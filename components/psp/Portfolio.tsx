"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { hasBootedThisSession, markBooted, useSettings, type SettingKey, type Settings } from "@/lib/settings";
import { cutoutTone, luminance, resolveColor, timeOfDayBrightness } from "@/lib/themes";
import { sound } from "@/lib/sound";
import { useMediaQuery } from "@/lib/hooks";
import { IconDefs } from "./Icons";
import WaveCanvas from "./WaveCanvas";
import PowerScreen from "./PowerScreen";
import BootSequence from "./BootSequence";
import StatusBar from "./StatusBar";
import XMB from "./XMB";

type Phase = "init" | "power" | "boot" | "xmb";

export default function Portfolio() {
  const { settings, update, loaded } = useSettings();
  const [preview, setPreview] = useState<{ key: SettingKey; value: string } | null>(null);
  const [phase, setPhase] = useState<Phase>("init");
  const [arrival, setArrival] = useState<"boot" | "cut">("cut");
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [glFailed, setGlFailed] = useState(false);
  const [now, setNow] = useState(() => new Date());

  const eff = useMemo<Settings>(
    () => (preview ? ({ ...settings, [preview.key]: preview.value } as Settings) : settings),
    [settings, preview],
  );

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(id);
  }, []);

  // Decide where to start once saved settings are known (first client render).
  if (phase === "init" && loaded) {
    const s = settings.startup;
    const skip = s === "off" || (s === "session" && hasBootedThisSession());
    setPhase(skip ? "xmb" : "power");
  }

  const color = resolveColor(eff.color, now);
  const brightness = timeOfDayBrightness(now);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--c1", color.c1);
    root.style.setProperty("--c2", color.c2);
    root.style.setProperty("--c3", color.c3);
    root.style.setProperty("--cut", cutoutTone(color));
    root.dataset.light = luminance(color.c2) > 0.3 ? "1" : "0";
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", color.c1);
  }, [color]);

  useEffect(() => {
    sound.keyTone = eff.keyTone === "on";
    sound.bootSound = eff.bootSound === "on";
    sound.setVolume(eff.volume);
  }, [eff.keyTone, eff.bootSound, eff.volume]);

  const onPreview = useCallback((key: SettingKey, value: string | null) => {
    setPreview(value === null ? null : { key, value });
  }, []);

  const onCommit = useCallback(
    (key: SettingKey, value: string) => {
      update(key, value as Settings[typeof key]);
      setPreview(null);
    },
    [update],
  );

  const powerOn = useCallback(() => {
    markBooted();
    setPhase("boot");
  }, []);

  const bootDone = useCallback((skipped: boolean) => {
    setArrival(skipped ? "cut" : "boot");
    setPhase("xmb");
  }, []);

  const replayBoot = useCallback(() => {
    sound.unlock();
    setPhase("boot");
  }, []);

  const soundOn = eff.keyTone === "on" || eff.bootSound === "on";
  const toggleSound = useCallback(() => {
    const next = soundOn ? "off" : "on";
    update("keyTone", next);
    update("bootSound", next);
  }, [soundOn, update]);

  return (
    <div className="psp" data-phase={phase} data-arrival={arrival}>
      <IconDefs />
      {phase === "xmb" && (
        <>
          <div className="bg">
            {!glFailed ? (
              <WaveCanvas
                mode="xmb"
                color={color}
                style={eff.theme}
                brightness={brightness}
                still={reduced}
                className="bg-canvas"
                onFail={() => setGlFailed(true)}
              />
            ) : (
              <div className="bg-fallback" data-style={eff.theme} />
            )}
          </div>
          <XMB settings={eff} onPreview={onPreview} onCommit={onCommit} onReplayBoot={replayBoot} autoFocus />
          <StatusBar clock={eff.clock} />
        </>
      )}
      {phase === "power" && <PowerScreen onPower={powerOn} soundOn={soundOn} onToggleSound={toggleSound} />}
      {phase === "boot" && <BootSequence reduced={reduced} onDone={bootDone} />}
    </div>
  );
}
