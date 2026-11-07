"use client";

import { useSyncExternalStore } from "react";
import { ALL_COLORS } from "./themes";
import { useIsClient } from "./hooks";

export type Settings = {
  /** "month" (PSP "By Month") or a color id */
  color: string;
  theme: "original" | "classic";
  keyTone: "on" | "off";
  bootSound: "on" | "off";
  volume: "low" | "medium" | "high";
  startup: "session" | "always" | "off";
  clock: "12" | "24";
};

export type SettingKey = keyof Settings;

export const DEFAULT_SETTINGS: Settings = {
  color: "month",
  theme: "original",
  keyTone: "on",
  bootSound: "on",
  volume: "medium",
  startup: "session",
  clock: "12",
};

export type SettingOption = { value: string; label: string; swatch?: string };

export const SETTING_OPTIONS: Record<SettingKey, SettingOption[]> = {
  color: [
    { value: "month", label: "By Month" },
    ...ALL_COLORS.map((c) => ({ value: c.id, label: c.name, swatch: c.c2 })),
  ],
  theme: [
    { value: "original", label: "Original" },
    { value: "classic", label: "Classic" },
  ],
  keyTone: [
    { value: "on", label: "On" },
    { value: "off", label: "Off" },
  ],
  bootSound: [
    { value: "on", label: "On" },
    { value: "off", label: "Off" },
  ],
  volume: [
    { value: "low", label: "Low" },
    { value: "medium", label: "Medium" },
    { value: "high", label: "High" },
  ],
  startup: [
    { value: "session", label: "Once per Visit" },
    { value: "always", label: "Every Time" },
    { value: "off", label: "Off" },
  ],
  clock: [
    { value: "12", label: "12-Hour Clock" },
    { value: "24", label: "24-Hour Clock" },
  ],
};

export function settingLabel(key: SettingKey, value: string): string {
  return SETTING_OPTIONS[key].find((o) => o.value === value)?.label ?? value;
}

const STORAGE_KEY = "rk-psp-settings-v1";

function isValid(key: SettingKey, value: unknown): value is string {
  return typeof value === "string" && SETTING_OPTIONS[key].some((o) => o.value === value);
}

export function loadSettings(): Settings {
  const out: Settings = { ...DEFAULT_SETTINGS };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return out;
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    (Object.keys(DEFAULT_SETTINGS) as SettingKey[]).forEach((k) => {
      if (isValid(k, parsed[k])) (out as Record<SettingKey, string>)[k] = parsed[k] as string;
    });
  } catch {
    /* private mode or blocked storage: defaults */
  }
  return out;
}

function saveSettings(s: Settings) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
  } catch {
    /* ignore */
  }
}

// Settings live in a tiny external store backed by localStorage, read with
// useSyncExternalStore so the server render uses the defaults and the client
// picks up saved values right after hydration (and from other tabs).
let cache: Settings | null = null;
const listeners = new Set<() => void>();

function readSettings(): Settings {
  if (!cache) cache = loadSettings();
  return cache;
}

function subscribeSettings(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key !== STORAGE_KEY) return;
    cache = loadSettings();
    cb();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

export function updateSetting<K extends SettingKey>(key: K, value: Settings[K]) {
  const next = { ...readSettings(), [key]: value };
  cache = next;
  saveSettings(next);
  listeners.forEach((l) => l());
}

const serverSettings = () => DEFAULT_SETTINGS;

export function useSettings() {
  const settings = useSyncExternalStore(subscribeSettings, readSettings, serverSettings);
  const loaded = useIsClient();
  return { settings, update: updateSetting, loaded };
}

const BOOTED_KEY = "rk-psp-booted";

export function hasBootedThisSession(): boolean {
  try {
    return window.sessionStorage.getItem(BOOTED_KEY) === "1";
  } catch {
    return false;
  }
}

export function markBooted() {
  try {
    window.sessionStorage.setItem(BOOTED_KEY, "1");
  } catch {
    /* ignore */
  }
}
