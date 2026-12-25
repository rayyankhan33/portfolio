"use client";

// Synthesized PSP-style system sounds. No audio files: every sound is generated
// with the Web Audio API.
//
// The UI clicks are modelled on measurements of a real PSP-3000 capture:
//   cursor  ~35 ms, peak near 6.84 kHz with partials at 4.9k, 7.5k, 8.6-9.1k, 9.9-10.3k
//   select  ~35 ms, peak near 6.42 kHz, about 6 dB quieter, partials at 4.6k, 7.0k, 8.2k, 9.3-9.8k
// Both have a fast transient that drops ~10 dB in 8 ms, a short plateau, then
// a quick decay. The start-up chime is an original composition timed to the
// boot animation (light line → silk waves → white flash → logo).

export type SoundName = "cursor" | "decide" | "back" | "options" | "error";
export type VolumeLevel = "low" | "medium" | "high";

type ClickSpec = {
  partials: [number, number][];
  level: number;
  plateau: number;
  tail: number;
  duration: number;
  pitch?: number;
};

const CURSOR: ClickSpec = {
  partials: [
    [6844, 1],
    [6902, 0.36],
    [4875, 0.23],
    [10172, 0.22],
    [9891, 0.21],
    [8859, 0.21],
    [7453, 0.2],
    [8625, 0.2],
    [9141, 0.19],
    [2109, 0.07],
  ],
  level: 0.34,
  plateau: 0.018,
  tail: 0.0036,
  duration: 0.05,
};

const DECIDE: ClickSpec = {
  partials: [
    [6422, 1],
    [6750, 0.16],
    [4594, 0.25],
    [9844, 0.23],
    [7031, 0.21],
    [6141, 0.21],
    [8156, 0.2],
    [9328, 0.2],
    [9609, 0.2],
    [2016, 0.09],
    [1594, 0.08],
    [844, 0.08],
  ],
  level: 0.24,
  plateau: 0.02,
  tail: 0.004,
  duration: 0.055,
};

const VOLUMES: Record<VolumeLevel, number> = { low: 0.32, medium: 0.6, high: 0.95 };

type WindowWithWebkit = Window & { webkitAudioContext?: typeof AudioContext };

function renderClick(ctx: BaseAudioContext, spec: ClickSpec): AudioBuffer {
  const sr = ctx.sampleRate;
  const n = Math.ceil(spec.duration * sr);
  const buf = ctx.createBuffer(1, n, sr);
  const d = buf.getChannelData(0);
  const pitch = spec.pitch ?? 1;
  const norm = spec.partials.reduce((a, [, amp]) => a + amp, 0) * 0.55;
  const phases = spec.partials.map((_, i) => (i * 2.399) % (Math.PI * 2));
  for (let i = 0; i < n; i++) {
    const t = i / sr;
    const attack = Math.min(1, t / 0.0005);
    const fast = Math.exp(-t / 0.0027);
    const body = t < spec.plateau ? 1 : Math.exp(-(t - spec.plateau) / spec.tail);
    const env = attack * (0.72 * fast + 0.28 * body);
    let s = 0;
    for (let k = 0; k < spec.partials.length; k++) {
      const [f, a] = spec.partials[k];
      s += a * Math.sin(2 * Math.PI * f * pitch * t + phases[k]);
    }
    const fadeOut = Math.min(1, (n - i) / (sr * 0.004));
    d[i] = (s / norm) * env * spec.level * fadeOut;
  }
  return buf;
}

function renderImpulse(ctx: BaseAudioContext, seconds: number, decay: number): AudioBuffer {
  const sr = ctx.sampleRate;
  const n = Math.floor(sr * seconds);
  const buf = ctx.createBuffer(2, n, sr);
  for (let ch = 0; ch < 2; ch++) {
    const d = buf.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < n; i++) {
      const t = i / sr;
      const white = Math.random() * 2 - 1;
      lp += 0.42 * (white - lp); // soften the tail a little
      const pre = t < 0.012 ? t / 0.012 : 1;
      d[i] = lp * pre * Math.pow(1 - i / n, decay);
    }
  }
  return buf;
}

class PSPSound {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private reverb: ConvolverNode | null = null;
  private buffers = new Map<SoundName, AudioBuffer>();
  private bootBus: GainNode | null = null;
  private lastPlay = new Map<SoundName, number>();

  keyTone = true;
  bootSound = true;
  private volume: VolumeLevel = "medium";

  get unlocked() {
    return !!this.ctx && this.ctx.state === "running";
  }

  /** Must be called from inside a user gesture (click, key, tap). */
  unlock(): boolean {
    if (typeof window === "undefined") return false;
    try {
      if (!this.ctx) {
        const Ctor = window.AudioContext || (window as WindowWithWebkit).webkitAudioContext;
        if (!Ctor) return false;
        const ctx = new Ctor();
        const comp = ctx.createDynamicsCompressor();
        comp.threshold.value = -10;
        comp.ratio.value = 4;
        comp.connect(ctx.destination);
        const master = ctx.createGain();
        master.gain.value = VOLUMES[this.volume];
        master.connect(comp);
        const reverb = ctx.createConvolver();
        reverb.buffer = renderImpulse(ctx, 2.6, 2.6);
        reverb.connect(master);
        this.ctx = ctx;
        this.master = master;
        this.reverb = reverb;
        this.buffers.set("cursor", renderClick(ctx, CURSOR));
        this.buffers.set("decide", renderClick(ctx, DECIDE));
        this.buffers.set("back", renderClick(ctx, { ...DECIDE, pitch: 0.94, level: 0.22 }));
        this.buffers.set("options", renderClick(ctx, { ...DECIDE, pitch: 1.06 }));
        this.buffers.set("error", renderClick(ctx, { ...DECIDE, pitch: 0.62, level: 0.3, duration: 0.07, tail: 0.008 }));
      }
      if (this.ctx.state !== "running") void this.ctx.resume();
      return true;
    } catch {
      return false;
    }
  }

  setVolume(level: VolumeLevel) {
    this.volume = level;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(VOLUMES[level], this.ctx.currentTime, 0.02);
    }
  }

  play(name: SoundName) {
    if (!this.keyTone || !this.ctx || !this.master) return;
    if (this.ctx.state !== "running") return;
    const buf = this.buffers.get(name);
    if (!buf) return;
    // Key-repeat can fire faster than the PSP's ~70 ms repeat; keep clicks distinct.
    const now = this.ctx.currentTime;
    const last = this.lastPlay.get(name) ?? -1;
    if (now - last < 0.028) return;
    this.lastPlay.set(name, now);
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.connect(this.master);
    src.start();
  }

  /**
   * Start-up chime, scheduled against the boot animation timeline (seconds).
   * `offset` starts it part-way through, when sound is turned on mid-animation.
   */
  playBoot(offset = 0) {
    if (!this.bootSound || !this.ctx || !this.master || !this.reverb) return;
    const ctx = this.ctx;
    if (offset > 7.4) return;
    this.stopBoot(0);
    const t0 = ctx.currentTime + 0.03 - offset;
    const bus = ctx.createGain();
    bus.gain.value = 0.9;
    bus.connect(this.master);
    const wet = ctx.createGain();
    wet.gain.value = 0.55;
    bus.connect(wet);
    wet.connect(this.reverb);
    this.bootBus = bus;

    const tone = (
      freq: number,
      start: number,
      attack: number,
      hold: number,
      release: number,
      peak: number,
      type: OscillatorType = "sine",
      detune = 0,
    ) => {
      const osc = ctx.createOscillator();
      osc.type = type;
      osc.frequency.value = freq;
      osc.detune.value = detune;
      const g = ctx.createGain();
      const s = t0 + start;
      g.gain.setValueAtTime(0, s);
      g.gain.linearRampToValueAtTime(peak, s + attack);
      g.gain.setValueAtTime(peak, s + attack + hold);
      g.gain.exponentialRampToValueAtTime(0.0001, s + attack + hold + release);
      osc.connect(g);
      g.connect(bus);
      osc.start(s);
      osc.stop(s + attack + hold + release + 0.05);
      return { osc, g };
    };

    // 1. The light line: a low, airy D add9 pad that swells in with the line.
    [146.83, 220.0, 329.63, 369.99].forEach((f, i) => {
      tone(f, 0.28 + i * 0.05, 0.9, 1.1, 1.3, 0.05 - i * 0.006, "sine", i % 2 ? 4 : -4);
    });
    // glassy shimmer on top, slowly tremolo'd
    [880, 1318.5].forEach((f, i) => {
      const { g } = tone(f, 0.45 + i * 0.12, 0.8, 1.2, 1.0, 0.012, "sine");
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 5.5 + i;
      const depth = ctx.createGain();
      depth.gain.value = 0.006;
      lfo.connect(depth);
      depth.connect(g.gain);
      lfo.start(t0 + 0.45);
      lfo.stop(t0 + 3.6);
    });

    // 2. Silk waves: a filtered-noise whoosh that rises and opens up.
    const noiseLen = Math.floor(ctx.sampleRate * 2.4);
    const noiseBuf = ctx.createBuffer(1, noiseLen, ctx.sampleRate);
    const nd = noiseBuf.getChannelData(0);
    for (let i = 0; i < noiseLen; i++) nd[i] = Math.random() * 2 - 1;
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuf;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.Q.value = 0.9;
    bp.frequency.setValueAtTime(320, t0 + 2.7);
    bp.frequency.exponentialRampToValueAtTime(2600, t0 + 4.5);
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0, t0 + 2.7);
    ng.gain.linearRampToValueAtTime(0.16, t0 + 3.9);
    ng.gain.linearRampToValueAtTime(0.0, t0 + 4.9);
    noise.connect(bp);
    bp.connect(ng);
    ng.connect(bus);
    noise.start(t0 + 2.7);
    noise.stop(t0 + 5.0);
    tone(110, 2.75, 1.2, 0.4, 0.8, 0.045, "sine");

    // 3. White flash + logo: a bright bell arpeggio (D major 9) with a soft sub.
    const bell = (f: number, start: number, peak: number) => {
      tone(f, start, 0.004, 0.02, 2.8, peak, "sine");
      tone(f * 2.76, start, 0.002, 0.0, 0.55, peak * 0.32, "sine");
      tone(f * 5.4, start, 0.001, 0.0, 0.18, peak * 0.14, "sine");
    };
    [587.33, 739.99, 880.0, 1108.73, 1318.51].forEach((f, i) => bell(f, 4.55 + i * 0.045, 0.085 - i * 0.008));
    tone(146.83, 4.5, 0.25, 0.6, 2.6, 0.06, "sine");
    tone(293.66, 4.52, 0.12, 0.4, 2.4, 0.03, "triangle");
    // 4. A last soft sparkle as the logo settles.
    bell(1760, 5.2, 0.02);
    bell(2349.3, 5.32, 0.014);

    // Fade the whole chime out as the logo wipes away.
    bus.gain.setValueAtTime(0.9, t0 + 7.6);
    bus.gain.linearRampToValueAtTime(0.0001, t0 + 8.8);
  }

  stopBoot(fadeMs = 300) {
    if (!this.bootBus || !this.ctx) return;
    const bus = this.bootBus;
    const now = this.ctx.currentTime;
    bus.gain.cancelScheduledValues(now);
    bus.gain.setValueAtTime(bus.gain.value, now);
    bus.gain.linearRampToValueAtTime(0.0001, now + Math.max(0.01, fadeMs / 1000));
    window.setTimeout(() => bus.disconnect(), fadeMs + 60);
    this.bootBus = null;
  }
}

export const sound = new PSPSound();
