"use client";

import { useId, type ReactNode } from "react";
import type { IconName, ProjectArt } from "@/lib/content";

// PSP-style glyphs: glossy white shapes with cut-outs tinted by the theme color
// (var(--cut)), drawn on a 64×64 grid.

const W = "url(#psp-gloss)";
const C = "var(--cut)";

/** Gradient shared by every glyph. Render once near the root. */
export function IconDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="psp-gloss" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.5" stopColor="#f3f5f7" />
          <stop offset="1" stopColor="#c8ced6" />
        </linearGradient>
      </defs>
    </svg>
  );
}

const WRENCH =
  "M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z";

function Badge() {
  return (
    <g>
      <circle cx="16" cy="16" r="13" fill={W} stroke={C} strokeWidth="2.2" />
      <path d={WRENCH} transform="translate(8 8.2) scale(0.68)" fill={C} />
    </g>
  );
}

const GITHUB =
  "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12";

const LINKEDIN =
  "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z";

function glyph(name: IconName) {
  switch (name) {
    case "toolbox":
      return (
        <>
          <path d="M24 12h16a4 4 0 0 1 4 4v7h-5v-6H25v6h-5v-7a4 4 0 0 1 4-4z" fill={W} />
          <rect x="4" y="22" width="56" height="32" rx="6" fill={W} />
          <rect x="4" y="33.5" width="56" height="4.5" fill={C} />
          <rect x="14" y="29" width="10" height="13" rx="2.2" fill={C} />
          <rect x="16.5" y="31.5" width="5" height="8" rx="1" fill={W} />
          <rect x="40" y="29" width="10" height="13" rx="2.2" fill={C} />
          <rect x="42.5" y="31.5" width="5" height="8" rx="1" fill={W} />
        </>
      );
    case "person":
      return (
        <>
          <circle cx="32" cy="20" r="12" fill={W} />
          <path d="M8 57c0-13.5 10.7-21.5 24-21.5S56 43.5 56 57z" fill={W} />
        </>
      );
    case "briefcase":
      return (
        <>
          <path d="M23 10h18a4 4 0 0 1 4 4v6h-5v-5H24v5h-5v-6a4 4 0 0 1 4-4z" fill={W} />
          <rect x="6" y="19" width="52" height="38" rx="7" fill={W} />
          <path d="M6 31c8 4 17 6 26 6s18-2 26-6v4c-8 4-17 6-26 6S14 39 6 35z" fill={C} />
          <rect x="27.5" y="32" width="9" height="10" rx="2" fill={C} />
          <rect x="30" y="34.5" width="4" height="5" rx="1" fill={W} />
        </>
      );
    case "gamepad":
      return (
        <>
          <path
            d="M19 17h26c7.5 0 12.6 5 14.2 12.5l3.1 14.6c1 4.9-2.6 9.4-7.6 9.4-3.3 0-6-1.9-7.4-4.8L44.8 42H19.2l-2.5 6.7c-1.4 2.9-4.1 4.8-7.4 4.8-5 0-8.6-4.5-7.6-9.4l3.1-14.6C6.4 22 11.5 17 19 17z"
            fill={W}
          />
          <path d="M15 24.5h4.5v5.5H25v4.5h-5.5V40H15v-5.5H9.5V30H15z" fill={C} />
          <circle cx="46" cy="25.5" r="2.9" fill={C} />
          <circle cx="52" cy="31.5" r="2.9" fill={C} />
          <circle cx="40" cy="31.5" r="2.9" fill={C} />
          <circle cx="46" cy="37.5" r="2.9" fill={C} />
        </>
      );
    case "chip":
      return (
        <>
          {[19, 26.5, 34, 41.5].map((p) => (
            <g key={p} fill={W}>
              <rect x={p} y="5" width="3.5" height="9" rx="1" />
              <rect x={p} y="50" width="3.5" height="9" rx="1" />
              <rect x="5" y={p} width="9" height="3.5" rx="1" />
              <rect x="50" y={p} width="9" height="3.5" rx="1" />
            </g>
          ))}
          <rect x="13" y="13" width="38" height="38" rx="6" fill={W} />
          <rect x="21.5" y="21.5" width="21" height="21" rx="3" fill={C} />
          <rect x="26" y="26" width="12" height="12" rx="1.5" fill={W} />
        </>
      );
    case "globe":
      return (
        <>
          <circle cx="32" cy="32" r="25" fill={W} />
          <g fill="none" stroke={C} strokeWidth="2.6">
            <ellipse cx="32" cy="32" rx="10.5" ry="25" />
            <path d="M32 7v50M7 32h50M10.8 19.5h42.4M10.8 44.5h42.4" />
          </g>
        </>
      );
    case "theme":
      return (
        <>
          <rect x="18" y="24" width="42" height="30" rx="4" fill={W} />
          <path d="M22 45c6-7 12-7 18-2s11 5 16-2v8.5a1.5 1.5 0 0 1-1.5 1.5h-31a1.5 1.5 0 0 1-1.5-1.5z" fill={C} />
          <Badge />
        </>
      );
    case "sound":
      return (
        <>
          <path d="M22 33h8l11-9v27l-11-9h-8z" fill={W} />
          <path d="M46.5 27c3.6 3.6 3.6 12.4 0 16" stroke={W} strokeWidth="3.4" fill="none" strokeLinecap="round" />
          <path d="M51.5 22c6.4 6.4 6.4 19.6 0 26" stroke={W} strokeWidth="3.4" fill="none" strokeLinecap="round" />
          <Badge />
        </>
      );
    case "system":
      return (
        <>
          <rect x="15" y="28" width="46" height="25" rx="12.5" fill={W} />
          <rect x="27" y="32" width="22" height="17" rx="1.5" fill={C} />
          <circle cx="21" cy="40.5" r="2.2" fill={C} />
          <circle cx="55" cy="40.5" r="2.2" fill={C} />
          <Badge />
        </>
      );
    case "info":
      return (
        <>
          <circle cx="39" cy="39" r="20" fill={W} />
          <rect x="36.4" y="35" width="5.2" height="15" rx="1.6" fill={C} />
          <circle cx="39" cy="29" r="3.1" fill={C} />
          <Badge />
        </>
      );
    case "profile":
      return (
        <>
          <rect x="5" y="13" width="54" height="38" rx="6" fill={W} />
          <circle cx="20.5" cy="27.5" r="6.2" fill={C} />
          <path d="M10.5 44.5c0-6.2 4.5-9.5 10-9.5s10 3.3 10 9.5z" fill={C} />
          <rect x="34" y="23" width="19" height="4" rx="2" fill={C} />
          <rect x="34" y="31" width="14" height="4" rx="2" fill={C} />
          <rect x="34" y="39" width="17" height="4" rx="2" fill={C} />
        </>
      );
    case "education":
      return (
        <>
          <path d="M32 11l29 12.5L32 36 3 23.5z" fill={W} />
          <path d="M15.5 30.5V41c0 4.3 7.4 8.5 16.5 8.5s16.5-4.2 16.5-8.5V30.5L32 37.8z" fill={W} />
          <path d="M55.5 25.5v15" stroke={W} strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="55.5" cy="43.5" r="3.2" fill={W} />
        </>
      );
    case "medal":
      return (
        <>
          <path d="M19 5h10l5.5 15h-10zM45 5H35l-5.5 15h10z" fill={W} opacity="0.9" />
          <circle cx="32" cy="40" r="17.5" fill={W} />
          <path d="M32 29.5l3.2 6.4 7.1 1-5.1 5 1.2 7-6.4-3.4-6.4 3.4 1.2-7-5.1-5 7.1-1z" fill={C} />
        </>
      );
    case "trophy":
      return (
        <>
          <path d="M19 9h26v15c0 8-5.8 13.5-13 13.5S19 32 19 24z" fill={W} />
          <path d="M19.5 13.5H11v4.5c0 6.3 4.3 10.4 9.5 11M44.5 13.5H53v4.5c0 6.3-4.3 10.4-9.5 11" stroke={W} strokeWidth="3.2" fill="none" />
          <rect x="28.5" y="36" width="7" height="9" fill={W} />
          <rect x="19" y="45" width="26" height="9" rx="2.5" fill={W} />
          <rect x="25" y="48.2" width="14" height="2.6" rx="1.3" fill={C} />
        </>
      );
    case "flask":
      return (
        <>
          <path d="M24 7h16v4.5h-2.5v12.6l14.6 22.6c2.5 3.9-.3 9.3-5 9.3H16.9c-4.7 0-7.5-5.4-5-9.3l14.6-22.6V11.5H24z" fill={W} />
          <path d="M19.4 41.5h25.2l5 7.6c.7 1.1-.1 2.5-1.4 2.5H15.8c-1.3 0-2.1-1.4-1.4-2.5z" fill={C} />
          <circle cx="29.5" cy="35" r="2.1" fill={C} />
          <circle cx="35.5" cy="29.5" r="1.7" fill={C} />
        </>
      );
    case "book":
      return (
        <>
          <path d="M5 15c9-3.5 18-2.4 25 2.6v34c-7-5-16-6.1-25-2.6z" fill={W} />
          <path d="M59 15c-9-3.5-18-2.4-25 2.6v34c7-5 16-6.1 25-2.6z" fill={W} />
          <path d="M10 24c5.5-1.6 10.5-1.1 15 1M10 31.5c5.5-1.6 10.5-1.1 15 1M39 25c4.5-2.1 9.5-2.6 15-1M39 32.5c4.5-2.1 9.5-2.6 15-1" stroke={C} strokeWidth="2.2" fill="none" strokeLinecap="round" />
        </>
      );
    case "mail":
      return (
        <>
          <rect x="5" y="14" width="54" height="36" rx="6" fill={W} />
          <path d="M9 19l23 17.5L55 19" stroke={C} strokeWidth="3.4" fill="none" strokeLinejoin="round" strokeLinecap="round" />
        </>
      );
    case "linkedin":
      return <path d={LINKEDIN} transform="translate(7 7) scale(2.083)" fill={W} />;
    case "github":
      return <path d={GITHUB} transform="translate(7 7) scale(2.083)" fill={W} />;
    case "resume":
      return (
        <>
          <path d="M16 5h22l13 13v39a2.5 2.5 0 0 1-2.5 2.5h-32A2.5 2.5 0 0 1 14 57V7.5A2.5 2.5 0 0 1 16 5z" fill={W} />
          <path d="M38 5v13h13z" fill={C} opacity="0.55" />
          <rect x="21" y="27" width="23" height="3.6" rx="1.8" fill={C} />
          <rect x="21" y="35" width="23" height="3.6" rx="1.8" fill={C} />
          <rect x="21" y="43" width="15" height="3.6" rx="1.8" fill={C} />
        </>
      );
    case "brain":
      return (
        <>
          <g stroke="#e9edf1" strokeWidth="2.4" opacity="0.9">
            <path d="M12 20L32 12M12 20L32 32M12 20L32 52M12 44L32 12M12 44L32 32M12 44L32 52M32 12L52 24M32 32L52 24M32 52L52 24M32 12L52 40M32 32L52 40M32 52L52 40" />
          </g>
          <g fill={W}>
            <circle cx="12" cy="20" r="6" />
            <circle cx="12" cy="44" r="6" />
            <circle cx="32" cy="12" r="6" />
            <circle cx="32" cy="32" r="6" />
            <circle cx="32" cy="52" r="6" />
            <circle cx="52" cy="24" r="6" />
            <circle cx="52" cy="40" r="6" />
          </g>
        </>
      );
    case "code":
      return (
        <>
          <rect x="5" y="11" width="54" height="42" rx="6" fill={W} />
          <path d="M24 23l-9 9 9 9M40 23l9 9-9 9M35.5 19.5l-7 25" stroke={C} strokeWidth="3.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case "database":
      return (
        <>
          <path d="M12 14c0-3.9 9-7 20-7s20 3.1 20 7v36c0 3.9-9 7-20 7s-20-3.1-20-7z" fill={W} />
          <path d="M12 14c0 3.9 9 7 20 7s20-3.1 20-7M12 26.5c0 3.9 9 7 20 7s20-3.1 20-7M12 39c0 3.9 9 7 20 7s20-3.1 20-7" stroke={C} strokeWidth="2.6" fill="none" />
        </>
      );
    case "kanban":
      return (
        <>
          <rect x="5" y="9" width="54" height="46" rx="6" fill={W} />
          <g fill={C}>
            <rect x="11" y="16" width="12" height="9" rx="1.5" />
            <rect x="11" y="28" width="12" height="9" rx="1.5" />
            <rect x="11" y="40" width="12" height="9" rx="1.5" />
            <rect x="26" y="16" width="12" height="9" rx="1.5" />
            <rect x="26" y="28" width="12" height="9" rx="1.5" />
            <rect x="41" y="16" width="12" height="9" rx="1.5" />
          </g>
        </>
      );
    case "docs":
      return (
        <>
          <path d="M23 4h18l11 11v31a2.5 2.5 0 0 1-2.5 2.5H23a2.5 2.5 0 0 1-2.5-2.5V6.5A2.5 2.5 0 0 1 23 4z" fill={W} opacity="0.6" />
          <path d="M14.5 13h18l11 11v33a2.5 2.5 0 0 1-2.5 2.5H14.5A2.5 2.5 0 0 1 12 57V15.5a2.5 2.5 0 0 1 2.5-2.5z" fill={W} />
          <rect x="17.5" y="33" width="20" height="3.2" rx="1.6" fill={C} />
          <rect x="17.5" y="40" width="20" height="3.2" rx="1.6" fill={C} />
          <rect x="17.5" y="47" width="13" height="3.2" rx="1.6" fill={C} />
        </>
      );
  }
}

export function Glyph({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      {glyph(name)}
    </svg>
  );
}

/** Small disc shown in front of sub-list rows (wrench for settings, like the PSP). */
export function RowDisc({ kind }: { kind: "wrench" | "dot" | "link" }) {
  return (
    <svg viewBox="0 0 32 32" className="row-disc" aria-hidden="true" focusable="false">
      <circle cx="16" cy="16" r="14" fill={W} />
      {kind === "wrench" && <path d={WRENCH} transform="translate(7.6 7.8) scale(0.7)" fill={C} />}
      {kind === "dot" && <circle cx="16" cy="16" r="5" fill={C} />}
      {kind === "link" && (
        <path d="M13 19l6-6M14.5 11.5l1.8-1.8a4 4 0 0 1 5.7 5.7l-1.8 1.8M17.5 20.5l-1.8 1.8a4 4 0 0 1-5.7-5.7l1.8-1.8" stroke={C} strokeWidth="2.4" fill="none" strokeLinecap="round" />
      )}
    </svg>
  );
}

export type ButtonGlyphName = "cross" | "circle" | "triangle" | "square";

/** The four face-button symbols, used in the hint bar. */
export function ButtonGlyph({ name }: { name: ButtonGlyphName }) {
  return (
    <svg viewBox="0 0 24 24" className="btn-glyph" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="11" fill="rgba(0,0,0,0.28)" stroke="rgba(255,255,255,0.9)" strokeWidth="1.3" />
      {name === "cross" && <path d="M8 8l8 8M16 8l-8 8" stroke="#fff" strokeWidth="1.9" strokeLinecap="round" />}
      {name === "circle" && <circle cx="12" cy="12" r="4.6" stroke="#fff" strokeWidth="1.9" fill="none" />}
      {name === "triangle" && <path d="M12 7l5.2 9H6.8z" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinejoin="round" />}
      {name === "square" && <rect x="7.6" y="7.6" width="8.8" height="8.8" stroke="#fff" strokeWidth="1.8" fill="none" />}
    </svg>
  );
}

/** Boot-screen logo: "RAY" drawn with thin orthogonal strokes. */
export function RayLogo({ className }: { className?: string }) {
  const s = 3.4;
  return (
    <svg viewBox="0 0 340 58" className={className} aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth={s} strokeLinecap="square" strokeLinejoin="miter">
        {/* R */}
        <path d="M2 2H96V28H2V56" />
        <path d="M54 28L96 56" />
        {/* A */}
        <path d="M122 2H216V56" />
        <path d="M122 28H216" />
        <path d="M122 28V56" />
        {/* Y */}
        <path d="M244 2V28H338V2" />
        <path d="M291 28V56" />
      </g>
    </svg>
  );
}

/** Project "game icons" (144×80, the PSP ICON0 proportion). */
export function ProjectIcon({ art, className }: { art: ProjectArt; className?: string }) {
  const id = useId().replace(/:/g, "");
  const g = (n: string) => `${id}-${n}`;
  const font = { fontFamily: "var(--font-saira), sans-serif" };
  let body: ReactNode = null;
  switch (art) {
    case "agent":
      body = (
        <>
          <defs>
            <linearGradient id={g("bg")} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#1b2a4a" />
              <stop offset="1" stopColor="#0a1120" />
            </linearGradient>
          </defs>
          <rect width="144" height="80" fill={`url(#${g("bg")})`} />
          {/* bounded loop: think → act → observe, inside a guard rail */}
          <rect x="80" y="10" width="56" height="58" rx="8" fill="none" stroke="#5fd3a5" strokeWidth="1.4" strokeDasharray="4 3" opacity="0.8" />
          <g stroke="#cfe0ff" strokeWidth="1.6" fill="none">
            <path d="M108 22a17 17 0 0 1 15 22" />
            <path d="M119 52a17 17 0 0 1-22 0" />
            <path d="M93 44a17 17 0 0 1 9-21" />
          </g>
          <g fill="#cfe0ff">
            <path d="M124 41l-1 5-4-3z" />
            <path d="M96 49l-1-5 5 1z" />
            <path d="M102 20l4 2-4 3z" />
          </g>
          <circle cx="108" cy="39" r="6" fill="#5fd3a5" />
          <path d="M105.5 39l2 2 3.5-4" stroke="#0a1120" strokeWidth="1.6" fill="none" strokeLinecap="round" />
          <text x="10" y="21" fontSize="6.6" letterSpacing="1.5" fill="#5fd3a5" style={font}>
            AGENTIC AI
          </text>
          <text x="9.5" y="41" fontSize="15.5" fontWeight="700" fill="#fff" style={font}>
            JobTracker
          </text>
          <text x="10" y="54" fontSize="7.4" fontWeight="600" fill="#b9c8e6" style={font}>
            bounded agent
          </text>
        </>
      );
      break;
    case "safelybuild":
      body = (
        <>
          <defs>
            <linearGradient id={g("bg")} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#24465c" />
              <stop offset="1" stopColor="#0b1821" />
            </linearGradient>
          </defs>
          <rect width="144" height="80" fill={`url(#${g("bg")})`} />
          <g stroke="#f39a2e" strokeWidth="2.2" fill="none" strokeLinecap="square">
            <path d="M88 68V27M106 68V27M124 68V39M88 27h18M88 41h36M88 55h36M84 68h46" />
          </g>
          <g fill="#f39a2e" opacity="0.25">
            <rect x="89" y="42" width="16" height="12" />
            <rect x="107" y="56" width="16" height="11" />
          </g>
          <g stroke="#e8eef3" strokeWidth="1.8" fill="none">
            <path d="M74 68V11M64 13h62M74 11l-9 2.5M118 13v17" />
            <path d="M74 19l8-6M74 27l8-6" opacity="0.6" />
          </g>
          <rect x="113" y="30" width="10" height="6" fill="#f39a2e" />
          <g fill="#e8eef3">
            <rect x="11" y="10" width="15" height="10" rx="2" />
            <path d="M26 13.5l6-3v9l-6-3z" />
            <circle cx="18.5" cy="15" r="2.6" fill="#24465c" />
          </g>
          <text x="10" y="58" fontSize="16.5" fontWeight="700" fill="#fff" style={font}>
            SafelyBuild
          </text>
          <text x="10.5" y="69" fontSize="6.4" letterSpacing="1.3" fill="#a9c0cf" style={font}>
            SITE MONITORING · FYP
          </text>
        </>
      );
      break;
    case "factory":
      body = (
        <>
          <defs>
            <linearGradient id={g("bg")} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#1e232b" />
              <stop offset="1" stopColor="#101317" />
            </linearGradient>
            <pattern id={g("hz")} width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="5" height="10" fill="#f2c200" />
              <rect x="5" width="5" height="10" fill="#15171b" />
            </pattern>
          </defs>
          <rect width="144" height="80" fill={`url(#${g("bg")})`} />
          <path d="M0 56L144 46V70H0z" fill="#2a3038" />
          <path d="M0 62L144 52" stroke="#3bbf5c" strokeWidth="3" opacity="0.8" />
          <g fill="#7d8794">
            <rect x="86" y="30" width="22" height="18" rx="2" />
            <rect x="104" y="21" width="4" height="27" />
            <circle cx="91" cy="50" r="3.5" />
            <circle cx="104" cy="50" r="3.5" />
            <rect x="110" y="40" width="14" height="3" />
          </g>
          <g fill="#e07b24">
            <rect x="110" y="30" width="12" height="9" />
            <rect x="110" y="21" width="12" height="8" />
          </g>
          <path d="M84 18h44v38H84z" fill="none" stroke="#ff3b30" strokeWidth="1.6" />
          <rect x="84" y="13" width="30" height="5" fill="#ff3b30" />
          <g fill="#9aa4b1">
            <circle cx="64" cy="27" r="3.6" />
            <path d="M59 32h10l1.5 14h-3l-1 10h-6l-1-10h-3z" />
          </g>
          <path d="M55 21h18v37H55z" fill="none" stroke="#f2c200" strokeWidth="1.4" />
          <rect y="72" width="144" height="8" fill={`url(#${g("hz")})`} />
          <text x="9" y="20" fontSize="6.4" letterSpacing="1.4" fill="#f2c200" style={font}>
            FACTORY
          </text>
          <text x="8.5" y="35" fontSize="14" fontWeight="700" fill="#fff" style={font}>
            SAFETY
          </text>
          <text x="8.5" y="47" fontSize="8.6" fontWeight="600" letterSpacing="0.4" fill="#d9dee5" style={font}>
            COMPLIANCE
          </text>
        </>
      );
      break;
    case "bistro":
      body = (
        <>
          <rect width="144" height="80" fill="#f4ede0" />
          <circle cx="116" cy="40" r="27" fill="#e7dcc8" />
          <circle cx="116" cy="40" r="19" fill="#f8f3ea" stroke="#d8c9b0" strokeWidth="1.5" />
          <path d="M83 20h30a5 5 0 0 1 5 5v9a5 5 0 0 1-5 5h-19l-7 6v-6h-4a5 5 0 0 1-5-5v-9a5 5 0 0 1 5-5z" fill="#c9582c" />
          <g fill="#f4ede0">
            <circle cx="91" cy="29.5" r="2.2" />
            <circle cx="98" cy="29.5" r="2.2" />
            <circle cx="105" cy="29.5" r="2.2" />
          </g>
          <path d="M100 44h31a4 4 0 0 1 4 4v7a4 4 0 0 1-4 4h-4v5l-6-5h-21a4 4 0 0 1-4-4v-7a4 4 0 0 1 4-4z" fill="#fff" stroke="#d8c9b0" />
          <path d="M106 50h22M106 54.5h14" stroke="#b8a88c" strokeWidth="2" strokeLinecap="round" />
          <text x="10" y="34" fontSize="7" letterSpacing="1.6" fill="#c9582c" style={font}>
            ORDER BY CHAT
          </text>
          <text x="9.5" y="52" fontSize="17" fontWeight="700" fill="#2b2420" style={font}>
            Bistro
          </text>
          <text x="9.5" y="68" fontSize="17" fontWeight="700" fill="#2b2420" style={font}>
            Prompt
          </text>
        </>
      );
      break;
    case "rag":
      body = (
        <>
          <rect width="144" height="80" fill="#10131a" />
          <g stroke="#ff4b4b" strokeWidth="1.2" opacity="0.7">
            <path d="M96 22L114 14M96 22L118 34M118 34L132 22M118 34L126 52M96 22L102 44M102 44L126 52M102 44L118 34" />
          </g>
          <g fill="#ff4b4b">
            <circle cx="96" cy="22" r="3" />
            <circle cx="114" cy="14" r="2.4" />
            <circle cx="118" cy="34" r="3.4" />
            <circle cx="132" cy="22" r="2.4" />
            <circle cx="126" cy="52" r="2.8" />
            <circle cx="102" cy="44" r="2.6" />
          </g>
          <g>
            <rect x="74" y="34" width="26" height="33" rx="2" fill="#2b313d" />
            <rect x="68" y="38" width="26" height="33" rx="2" fill="#e9edf3" />
            <path d="M73 46h16M73 51h16M73 56h11M73 61h14" stroke="#9aa3b2" strokeWidth="1.8" strokeLinecap="round" />
          </g>
          <circle cx="93" cy="62" r="7" fill="none" stroke="#ff4b4b" strokeWidth="2.6" />
          <path d="M98 67l5 5" stroke="#ff4b4b" strokeWidth="3" strokeLinecap="round" />
          <text x="10" y="22" fontSize="6.6" letterSpacing="1.5" fill="#ff7a6e" style={font}>
            PDF · Q&amp;A
          </text>
          <text x="9.5" y="44" fontSize="22" fontWeight="700" fill="#fff" style={font}>
            RAG
          </text>
          <text x="10" y="58" fontSize="9.5" fontWeight="600" fill="#cfd6e2" style={font}>
            Assistant
          </text>
        </>
      );
      break;
    case "torcs":
      body = (
        <>
          <defs>
            <linearGradient id={g("bg")} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#32363d" />
              <stop offset="1" stopColor="#1b1d21" />
            </linearGradient>
          </defs>
          <rect width="144" height="80" fill={`url(#${g("bg")})`} />
          <path d="M60 80C70 50 98 40 144 34V58C112 62 92 68 86 80z" fill="#45494f" />
          <path d="M60 80C70 50 98 40 144 34" stroke="#f3f3f3" strokeWidth="1.6" fill="none" />
          <path d="M86 80C92 68 112 62 144 58" stroke="#f3f3f3" strokeWidth="1.6" fill="none" />
          <path d="M73 80C82 58 106 50 144 46" stroke="#f3f3f3" strokeWidth="1.2" fill="none" strokeDasharray="5 5" opacity="0.7" />
          <path d="M57 80C67 49 96 38 144 31" stroke="#e53935" strokeWidth="3.4" fill="none" strokeDasharray="5 5" />
          <g transform="translate(103 44) rotate(-12)">
            <rect x="-10" y="-4" width="20" height="8" rx="3" fill="#e53935" />
            <rect x="-3" y="-3" width="6" height="6" rx="1" fill="#1b1d21" />
          </g>
          <path d="M14 58h28M10 64h22M18 52h20" stroke="#8a9099" strokeWidth="1.6" strokeLinecap="round" opacity="0.6" />
          <text x="10" y="21" fontSize="6.6" letterSpacing="1.5" fill="#e53935" style={font}>
            AUTONOMOUS
          </text>
          <text x="9.5" y="40" fontSize="19" fontWeight="700" fill="#fff" style={font}>
            TORCS
          </text>
        </>
      );
      break;
    case "treap":
      body = (
        <>
          <defs>
            <linearGradient id={g("bg")} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#0f4553" />
              <stop offset="1" stopColor="#072029" />
            </linearGradient>
          </defs>
          <rect width="144" height="80" fill={`url(#${g("bg")})`} />
          <g stroke="#7fd4d0" strokeWidth="1.5" opacity="0.85">
            <path d="M106 14L88 32M106 14L124 32M88 32L78 52M88 32L98 52M124 32L116 52M124 32L134 52M98 52L92 68M98 52L106 68" />
          </g>
          <g fill="#e9fbfa">
            <circle cx="106" cy="14" r="5" />
            <circle cx="88" cy="32" r="4.4" />
            <circle cx="124" cy="32" r="4.4" />
            <circle cx="78" cy="52" r="3.6" />
            <circle cx="98" cy="52" r="3.6" />
            <circle cx="116" cy="52" r="3.6" />
            <circle cx="134" cy="52" r="3.6" />
            <circle cx="92" cy="68" r="3" />
            <circle cx="106" cy="68" r="3" />
          </g>
          <circle cx="106" cy="14" r="2" fill="#0f4553" />
          <text x="10" y="21" fontSize="6.6" letterSpacing="1.5" fill="#7fd4d0" style={font}>
            FEED ENGINE
          </text>
          <text x="9.5" y="42" fontSize="21" fontWeight="700" fill="#fff" style={font}>
            TREAP
          </text>
          <text x="10" y="56" fontSize="8" fontWeight="600" fill="#bfe9e7" style={font}>
            1M+ posts
          </text>
        </>
      );
      break;
    case "blood":
      body = (
        <>
          <defs>
            <linearGradient id={g("bg")} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#c21a2c" />
              <stop offset="1" stopColor="#6e0912" />
            </linearGradient>
          </defs>
          <rect width="144" height="80" fill={`url(#${g("bg")})`} />
          <path d="M112 10c9 13 17 22 17 33a17 17 0 0 1-34 0c0-11 8-20 17-33z" fill="#fff" />
          <path d="M108.5 40h7M112 36.5v7" stroke="#c21a2c" strokeWidth="3.4" strokeLinecap="round" />
          <text x="10" y="21" fontSize="6.6" letterSpacing="1.5" fill="#ffc9cf" style={font}>
            MERN · AGILE
          </text>
          <text x="9.5" y="43" fontSize="15.5" fontWeight="700" fill="#fff" style={font}>
            Blood
          </text>
          <text x="9.5" y="59" fontSize="15.5" fontWeight="700" fill="#fff" style={font}>
            Donation
          </text>
        </>
      );
      break;
  }
  return (
    <svg viewBox="0 0 144 80" className={className} aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid slice">
      {body}
    </svg>
  );
}
