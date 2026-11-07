"use client";

import { useEffect, useRef } from "react";
import { hexToRgb, type ThemeColor } from "@/lib/themes";

// Full-screen WebGL background.
//  mode "xmb":  PSP background gradient + the moving wave ("Original") or the
//               thin wavy lines ("Classic").
//  mode "boot": the blue-to-pink silk waves from the start-up animation.

const VERT = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

const XMB_FRAG = `
precision mediump float;
uniform vec2 uRes;
uniform float uTime;
uniform vec3 uC1;
uniform vec3 uC2;
uniform vec3 uC3;
uniform float uBright;
uniform float uStyle;

float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float x = uv.x;
  float y = 1.0 - uv.y;
  float ar = uRes.x / uRes.y;
  float xs = x * clamp(ar, 0.6, 2.0) * 1.15;

  vec3 col = mix(uC1, uC2, smoothstep(0.0, 0.62, y));
  vec3 low = mix(uC2, uC3, 0.32);
  col = mix(col, low, smoothstep(0.52, 1.05, y));
  col *= 0.93 + 0.11 * x;
  // faint vertical banding, like the PSP's stretched gradient bitmap
  col *= 1.0 + 0.012 * sin(gl_FragCoord.x * 0.11);

  float t = uTime;
  if (uStyle < 0.5) {
    float w1 = 0.585 + 0.070 * sin(xs * 1.75 + t * 0.30) + 0.028 * sin(xs * 3.6 - t * 0.21 + 1.1);
    float w2 = 0.655 + 0.055 * sin(xs * 1.35 - t * 0.24 + 2.3) + 0.022 * sin(xs * 3.0 + t * 0.27 + 0.4);
    float w3 = 0.455 + 0.045 * sin(xs * 2.1 + t * 0.17 + 4.0);
    float d1 = y - w1;
    float d2 = y - w2;
    float d3 = y - w3;
    float f1 = smoothstep(-0.003, 0.17, d1);
    col = mix(col, uC3, f1 * 0.58);
    float f2 = smoothstep(-0.003, 0.24, d2);
    col = mix(col, mix(uC3, vec3(1.0), 0.28), f2 * 0.24);
    col += vec3(1.0) * step(0.0, d1) * exp(-pow(max(d1, 0.0) / 0.055, 1.4)) * 0.11;
    col += vec3(1.0) * exp(-pow(d1 / 0.0042, 2.0)) * 0.22;
    col += vec3(1.0) * exp(-pow(d2 / 0.0034, 2.0)) * 0.13;
    col += vec3(1.0) * exp(-pow(d3 / 0.0040, 2.0)) * 0.07;
    col += vec3(1.0) * smoothstep(0.0, 0.07, d3) * (1.0 - smoothstep(0.07, 0.28, d3)) * 0.03;
  } else {
    float acc = 0.0;
    for (int i = 0; i < 8; i++) {
      float fi = float(i);
      float yy = 0.55 + 0.013 * fi + 0.07 * sin(xs * (1.25 + 0.16 * fi) + t * (0.20 + 0.035 * fi) + fi * 0.9);
      float d = abs(y - yy);
      acc += exp(-pow(d / 0.0026, 2.0)) * 0.5 + exp(-pow(d / 0.018, 2.0)) * 0.045;
    }
    col = mix(col, low, smoothstep(0.55, 1.0, y) * 0.35);
    col += vec3(acc) * 0.42;
  }

  col *= uBright;
  col += (hash(gl_FragCoord.xy + fract(t * 7.0)) - 0.5) / 255.0;
  gl_FragColor = vec4(col, 1.0);
}
`;

const BOOT_FRAG = `
precision mediump float;
uniform vec2 uRes;
uniform float uTime;

float silk(float x, float base, float t, float k) {
  return base + 0.10 * sin(x * (1.3 + k * 0.3) + t * (0.8 + k * 0.15) + k * 2.1)
              + 0.04 * sin(x * (2.9 + k * 0.7) - t * 0.6 + k * 1.3);
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float x = uv.x * clamp(uRes.x / uRes.y, 0.6, 2.0);
  float y = 1.0 - uv.y;
  float t = uTime;
  float p = clamp((t - 2.75) / 1.85, 0.0, 1.0);

  vec3 deep = vec3(0.0, 0.07, 0.52);
  vec3 blue = vec3(0.04, 0.29, 1.0);
  vec3 lilac = vec3(0.74, 0.56, 1.0);
  vec3 pink = vec3(1.0, 0.63, 0.93);

  // backdrop: saturated blue on the left and low down, pink toward the top right
  float diag = clamp(uv.x * 0.75 + (1.0 - y) * 0.7 - 0.35 + p * 0.15, 0.0, 1.0);
  vec3 col = mix(blue, pink, smoothstep(0.15, 0.95, diag));
  col = mix(deep, col, smoothstep(0.0, 0.35, uv.x + (1.0 - y) * 0.4));

  // three satin sheets: lit near their crest (colour from the surface slope),
  // falling into deep blue further down; the camera drifts up through them
  float lift = p * 0.28;
  for (int i = 0; i < 3; i++) {
    float k = float(i);
    float base = 0.58 + k * 0.09 - lift;
    float h = silk(x, base, t, k);
    float hd = silk(x + 0.02, base, t, k);
    float slope = (hd - h) / 0.02;
    float d = y - h;
    float inside = smoothstep(-0.003, 0.014, d);
    float lit = clamp(0.55 - slope * 0.8, 0.0, 1.0);
    vec3 sheet = mix(blue, mix(lilac, pink, diag), lit);
    sheet = mix(sheet, deep, smoothstep(0.02, 0.5, d) * 0.62);
    col = mix(col, sheet, inside * (0.8 - k * 0.14));
    col += vec3(1.0, 0.92, 1.0) * exp(-pow(d / 0.018, 2.0)) * (0.2 - k * 0.04);
  }

  // brighten as the camera rises, then wash to white for the logo
  col = mix(col, vec3(1.0), smoothstep(0.6, 1.0, p) * 0.3);
  float fadeIn = smoothstep(2.7, 3.2, t);
  col = mix(vec3(0.0, 0.01, 0.07), col, fadeIn);
  col = mix(col, vec3(1.0, 0.98, 1.0), smoothstep(4.3, 4.68, t));
  gl_FragColor = vec4(col, 1.0);
}
`;

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const sh = gl.createShader(type);
  if (!sh) return null;
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    console.warn(gl.getShaderInfoLog(sh));
    gl.deleteShader(sh);
    return null;
  }
  return sh;
}

function program(gl: WebGLRenderingContext, frag: string) {
  const vs = compile(gl, gl.VERTEX_SHADER, VERT);
  const fs = compile(gl, gl.FRAGMENT_SHADER, frag);
  if (!vs || !fs) return null;
  const p = gl.createProgram();
  if (!p) return null;
  gl.attachShader(p, vs);
  gl.attachShader(p, fs);
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
    console.warn(gl.getProgramInfoLog(p));
    return null;
  }
  return p;
}

const norm = (hex: string) => hexToRgb(hex).map((v) => v / 255) as [number, number, number];

type Props = {
  mode: "xmb" | "boot";
  color?: ThemeColor;
  style?: "original" | "classic";
  brightness?: number;
  /** freeze the animation (reduced motion) */
  still?: boolean;
  className?: string;
  /** called once if WebGL is unavailable */
  onFail?: () => void;
};

export default function WaveCanvas({ mode, color, style = "original", brightness = 1, still = false, className, onFail }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const live = useRef({ color, style, brightness, still });
  useEffect(() => {
    live.current = { color, style, brightness, still };
  }, [color, style, brightness, still]);

  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    // A fresh canvas per mount: the context is released on cleanup, and a
    // remount (React dev double-invoke, start-up replay) never reuses a dead one.
    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    canvas.style.cssText = "display:block;width:100%;height:100%";
    host.appendChild(canvas);
    const gl = (canvas.getContext("webgl", { antialias: false, alpha: false, premultipliedAlpha: false, powerPreference: "low-power" }) ||
      canvas.getContext("experimental-webgl")) as WebGLRenderingContext | null;
    if (!gl) {
      canvas.remove();
      onFail?.();
      return;
    }
    const prog = program(gl, mode === "boot" ? BOOT_FRAG : XMB_FRAG);
    if (!prog) {
      canvas.remove();
      onFail?.();
      return;
    }
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const u = (n: string) => gl.getUniformLocation(prog, n);
    const uRes = u("uRes");
    const uTime = u("uTime");
    const uC1 = u("uC1");
    const uC2 = u("uC2");
    const uC3 = u("uC3");
    const uBright = u("uBright");
    const uStyle = u("uStyle");

    // Colors ease toward their target, so theme changes cross-fade like the PSP.
    const cur = { c1: [0, 0, 0], c2: [0, 0, 0], c3: [0, 0, 0], b: 1, s: 0 };
    let first = true;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const scale = mode === "boot" ? 0.6 : 0.75;
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr * scale));
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr * scale));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let raf = 0;
    const start = performance.now();
    let last = start;
    let frozenAt = -1;

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (document.hidden) return;
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      const { color: c, style: st, brightness: br, still: sti } = live.current;
      let t = (now - start) / 1000;
      if (sti && mode === "xmb") {
        if (frozenAt < 0) frozenAt = 7.3;
        t = frozenAt;
      }
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, t);
      if (mode === "xmb" && c) {
        const tgt = { c1: norm(c.c1), c2: norm(c.c2), c3: norm(c.c3) };
        const k = first ? 1 : 1 - Math.exp(-dt * 7);
        (["c1", "c2", "c3"] as const).forEach((key) => {
          for (let i = 0; i < 3; i++) cur[key][i] += (tgt[key][i] - cur[key][i]) * k;
        });
        cur.b += (br - cur.b) * (first ? 1 : 1 - Math.exp(-dt * 4));
        const sTarget = st === "classic" ? 1 : 0;
        cur.s = sTarget;
        first = false;
        gl.uniform3fv(uC1, cur.c1);
        gl.uniform3fv(uC2, cur.c2);
        gl.uniform3fv(uC3, cur.c3);
        gl.uniform1f(uBright, cur.b);
        gl.uniform1f(uStyle, cur.s);
      }
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    raf = requestAnimationFrame(frame);

    const onLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(raf);
      onFail?.();
    };
    canvas.addEventListener("webglcontextlost", onLost);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener("webglcontextlost", onLost);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      canvas.remove();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode]);

  return <div ref={ref} className={className} aria-hidden="true" />;
}
