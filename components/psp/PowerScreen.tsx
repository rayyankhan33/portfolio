"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { sound } from "@/lib/sound";
import { useMediaQuery } from "@/lib/hooks";

// The PSP is off: a dark screen and the power LED. Browsers only allow audio
// after a user gesture, so this press is also what unlocks the start-up chime.

type Props = {
  onPower: () => void;
  soundOn: boolean;
  onToggleSound: () => void;
};

const IGNORE = new Set(["Tab", "Shift", "Control", "Alt", "Meta", "CapsLock", "ContextMenu"]);

export default function PowerScreen({ onPower, soundOn, onToggleSound }: Props) {
  const [pressed, setPressed] = useState(false);
  const coarse = useMediaQuery("(pointer: coarse)");
  const mainRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    mainRef.current?.focus({ preventScroll: true });
  }, []);

  const power = useCallback(() => {
    if (pressed) return;
    setPressed(true);
    sound.unlock();
    window.setTimeout(onPower, 320);
  }, [pressed, onPower]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (IGNORE.has(e.key) || e.altKey || e.ctrlKey || e.metaKey) return;
      const t = e.target as HTMLElement | null;
      if (t?.closest(".power-sound, .skip-link, .textver") || window.location.hash === "#text-version") return;
      e.preventDefault();
      power();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [power]);

  return (
    <div className="power" data-pressed={pressed ? "1" : "0"}>
      <button ref={mainRef} type="button" className="power-main" onClick={power} aria-label="Power on and start the portfolio">
        <span className="power-led" aria-hidden="true" />
        <span className="power-word" aria-hidden="true">
          POWER
        </span>
        <span className="power-hint">{coarse ? "Tap to power on" : "Press any button to power on"}</span>
      </button>
      <p className="power-name">Rayyan Khan · AI/Software Engineer &amp; Technical Project Manager</p>
      <button type="button" className="power-sound" onClick={onToggleSound} aria-pressed={soundOn}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z" fill="currentColor" />
          {soundOn ? (
            <path d="M15.5 9.2a4 4 0 0 1 0 5.6M18 7a7 7 0 0 1 0 10" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" />
          ) : (
            <path d="M15.5 9.5l5 5m0-5l-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          )}
        </svg>
        Sound {soundOn ? "On" : "Off"}
      </button>
    </div>
  );
}
