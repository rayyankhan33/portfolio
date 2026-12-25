"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { sound } from "@/lib/sound";
import { useMediaQuery } from "@/lib/hooks";
import { RayLogo } from "./Icons";
import WaveCanvas from "./WaveCanvas";

// Start-up animation, timed against the PSP-3000 boot (8.8 s):
//  0.25s  a thin cyan light line draws across the screen, credit text on it
//  2.7s   the line fades, blue-to-pink silk waves rise
//  4.4s   white flash, logo appears; a yellow bloom then a cyan/green/yellow wash
//  7.5s   the logo is wiped away left to right as the screen dims to grey
//  8.7s   hand over to the XMB

type Props = {
  reduced: boolean;
  onDone: (skipped: boolean) => void;
};

const IGNORE = new Set(["Tab", "Shift", "Control", "Alt", "Meta", "CapsLock"]);

export default function BootSequence({ reduced, onDone }: Props) {
  const [leaving, setLeaving] = useState(false);
  const coarse = useMediaQuery("(pointer: coarse)");
  const doneRef = useRef(false);
  const startRef = useRef(0);
  // Browsers only let audio start after a click, tap or key press. Try anyway
  // (Chrome allows it on sites you visit often); if it's blocked, the first
  // press turns the chime on, joining the animation where it is, and later
  // presses skip.
  const [needsTap, setNeedsTap] = useState(() => {
    if (reduced || !sound.bootSound) return false;
    sound.unlock();
    return !sound.unlocked;
  });
  const needsTapRef = useRef(needsTap);

  const finish = useCallback(
    (skipped: boolean) => {
      if (doneRef.current) return;
      doneRef.current = true;
      onDone(skipped);
    },
    [onDone],
  );

  useEffect(() => {
    startRef.current = performance.now();
    if (!reduced) sound.playBoot();
    const t = window.setTimeout(() => finish(false), reduced ? 1900 : 8700);
    return () => {
      window.clearTimeout(t);
      sound.stopBoot(200);
    };
  }, [finish, reduced]);

  const skip = useCallback(() => {
    if (leaving || doneRef.current) return;
    if (needsTapRef.current) {
      needsTapRef.current = false;
      setNeedsTap(false);
      sound.unlock();
      sound.playBoot((performance.now() - startRef.current) / 1000);
      return;
    }
    if (performance.now() - startRef.current < 450) return;
    setLeaving(true);
    sound.stopBoot(380);
    window.setTimeout(() => finish(true), 400);
  }, [leaving, finish]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (IGNORE.has(e.key) || e.altKey || e.ctrlKey || e.metaKey) return;
      if ((e.target as HTMLElement | null)?.closest(".textver, .skip-link")) return;
      e.preventDefault();
      skip();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [skip]);

  return (
    <div
      className="boot"
      data-leaving={leaving ? "1" : "0"}
      data-reduced={reduced ? "1" : "0"}
      onPointerDown={skip}
      role="img"
      aria-label="Start-up animation: Rayyan Khan Portfolio"
    >
      {!reduced && (
        <>
          <div className="boot-line" />
          <p className="boot-credit">AI Engineering · Technical Project Management</p>
          <WaveCanvas mode="boot" className="boot-silk" />
        </>
      )}
      <div className="boot-white" />
      {!reduced && (
        <div className="boot-bloom">
          <i className="bloom-a" />
          <i className="bloom-b" />
        </div>
      )}
      <div className="boot-logo">
        <RayLogo className="ray" />
        <p className="boot-sub">Rayyan Khan Portfolio</p>
      </div>
      <div className="boot-dim" />
      <p className="boot-skip" aria-hidden="true">
        {needsTap
          ? coarse
            ? "Tap for sound"
            : "Press any button for sound"
          : coarse
            ? "Tap to skip"
            : "Press any button to skip"}
      </p>
    </div>
  );
}
