"use client";

import { useEffect, useState } from "react";

// Top-right clock and battery, as on the PSP. The battery reflects the real
// device battery where the browser exposes it (Chromium), otherwise it shows full.

type BatteryLike = EventTarget & { level: number; charging: boolean };

export default function StatusBar({ clock }: { clock: "12" | "24" }) {
  const [now, setNow] = useState<Date | null>(null);
  const [batt, setBatt] = useState<{ level: number; charging: boolean } | null>(null);

  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = window.setInterval(tick, 10_000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const nav = navigator as Navigator & { getBattery?: () => Promise<BatteryLike> };
    if (!nav.getBattery) return;
    let mgr: BatteryLike | null = null;
    const upd = () => {
      if (mgr) setBatt({ level: mgr.level, charging: mgr.charging });
    };
    nav
      .getBattery()
      .then((m) => {
        mgr = m;
        upd();
        m.addEventListener("levelchange", upd);
        m.addEventListener("chargingchange", upd);
      })
      .catch(() => {});
    return () => {
      mgr?.removeEventListener("levelchange", upd);
      mgr?.removeEventListener("chargingchange", upd);
    };
  }, []);

  if (!now) return <div className="status" aria-hidden="true" />;

  const h = now.getHours();
  const mm = String(now.getMinutes()).padStart(2, "0");
  const time = clock === "24" ? `${h}:${mm}` : `${h % 12 || 12}:${mm}`;
  const level = batt ? batt.level : 1;
  const bars = level > 0.66 ? 3 : level > 0.33 ? 2 : level > 0.1 ? 1 : 0;

  return (
    <div className="status" aria-hidden="true">
      <span className="status-date">
        {now.getMonth() + 1}/{now.getDate()}
      </span>
      <span className="status-time">
        {time}
        {clock === "12" && <small>{h < 12 ? "AM" : "PM"}</small>}
      </span>
      <svg className="battery" data-charging={batt?.charging ? "1" : "0"} data-low={bars === 0 ? "1" : "0"} viewBox="0 0 34 16">
        <rect x="1" y="1.5" width="28" height="13" rx="2.2" fill="none" stroke="#fff" strokeWidth="1.6" />
        <rect x="29.6" y="5" width="3.2" height="6" rx="1" fill="#fff" />
        {[0, 1, 2].map((i) => (
          <rect key={i} className="bar" x={3.6 + i * 8.4} y="4" width="7" height="8" rx="0.8" fill="#fff" opacity={i < bars ? 1 : 0.16} />
        ))}
      </svg>
    </div>
  );
}
