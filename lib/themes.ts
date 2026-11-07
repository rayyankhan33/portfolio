// PSP XMB background colors.
// Values were sampled from a real PSP-3000 capture (Theme Settings > Color),
// at three points per color: upper area, middle, and the lit area under the wave.
// Month mapping follows the PSP's "By Month" behaviour (gray, dull yellow, lime,
// pink, dark green, light purple, teal-blue, blue, purple, gold, brown, red).

export type ThemeColor = {
  id: string;
  name: string;
  /** upper background */
  c1: string;
  /** middle background */
  c2: string;
  /** lit area under the wave */
  c3: string;
};

export const MONTH_COLORS: ThemeColor[] = [
  { id: "jan", name: "Silver", c1: "#8f98a7", c2: "#7d808a", c3: "#d0d6df" },
  { id: "feb", name: "Gold", c1: "#dbae12", c2: "#c89a06", c3: "#f2cf3a" },
  { id: "mar", name: "Lime", c1: "#8bcc39", c2: "#6fb726", c3: "#c6f12f" },
  { id: "apr", name: "Pink", c1: "#f88aa4", c2: "#f47b9f", c3: "#ffc6b8" },
  { id: "may", name: "Green", c1: "#017a2e", c2: "#028832", c3: "#4be593" },
  { id: "jun", name: "Lavender", c1: "#7a4bb0", c2: "#8b63ce", c3: "#f2a2ff" },
  { id: "jul", name: "Teal", c1: "#078fb2", c2: "#08a4c4", c3: "#6bf8dd" },
  { id: "aug", name: "Blue", c1: "#00105f", c2: "#0a4ead", c3: "#62e6fe" },
  { id: "sep", name: "Purple", c1: "#2a035a", c2: "#5e0b85", c3: "#e73ee0" },
  { id: "oct", name: "Amber", c1: "#f5a524", c2: "#f39a1f", c3: "#fdd64a" },
  { id: "nov", name: "Bronze", c1: "#59210f", c2: "#4a140a", c3: "#c2500f" },
  { id: "dec", name: "Red", c1: "#a71008", c2: "#c51500", c3: "#ff8a2a" },
];

// The PSP-2000/3000 added extra colors beyond the twelve monthly ones.
export const EXTRA_COLORS: ThemeColor[] = [
  { id: "black", name: "Black", c1: "#24252f", c2: "#0c0f18", c3: "#55576a" },
  { id: "slate", name: "Slate", c1: "#454361", c2: "#3a3c5b", c3: "#8f8fbb" },
  { id: "indigo", name: "Indigo", c1: "#54499d", c2: "#434598", c3: "#9f97e2" },
  { id: "periwinkle", name: "Periwinkle", c1: "#7168bb", c2: "#6161b1", c3: "#aea4f3" },
  { id: "lilac", name: "Lilac", c1: "#c9a9cf", c2: "#b3a6cf", c3: "#ece0ff" },
  { id: "plum", name: "Plum", c1: "#840053", c2: "#91005a", c3: "#ff62c8" },
  { id: "orchid", name: "Orchid", c1: "#c42f9f", c2: "#d335a6", c3: "#ff93f2" },
  { id: "crimson", name: "Crimson", c1: "#c4022f", c2: "#d9013b", c3: "#fd98b4" },
  { id: "coral", name: "Coral", c1: "#ef6a86", c2: "#f9739a", c3: "#ffd0d3" },
  { id: "emerald", name: "Emerald", c1: "#01a73a", c2: "#00ba40", c3: "#3affa0" },
  { id: "khaki", name: "Khaki", c1: "#a58f60", c2: "#8d6e3f", c3: "#d8c497" },
  { id: "sun", name: "Sun", c1: "#eeaf10", c2: "#f1b511", c3: "#ffe713" },
];

export const ALL_COLORS: ThemeColor[] = [...MONTH_COLORS, ...EXTRA_COLORS];

export function colorById(id: string): ThemeColor | undefined {
  return ALL_COLORS.find((c) => c.id === id);
}

export function monthColor(date = new Date()): ThemeColor {
  return MONTH_COLORS[date.getMonth()];
}

/** Resolve a settings value ("month" or a color id) to a color. */
export function resolveColor(value: string, date = new Date()): ThemeColor {
  if (value === "month") return monthColor(date);
  return colorById(value) ?? monthColor(date);
}

/** CSS gradient used for a color's swatch (settings value or color id). */
export function swatchFor(value: string, date = new Date()): string {
  const c = resolveColor(value, date);
  return `linear-gradient(160deg, ${c.c1}, ${c.c2} 55%, ${c.c3})`;
}

export function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.split("").map((c) => c + c).join("") : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function rgbToHex([r, g, b]: [number, number, number]): string {
  return (
    "#" +
    [r, g, b]
      .map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0"))
      .join("")
  );
}

function channel(v: number) {
  const s = v / 255;
  return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
}

export function luminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex);
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

/** Darker, more saturated tone of the theme used for icon cut-outs (like the PSP). */
export function cutoutTone(c: ThemeColor): string {
  const [r, g, b] = hexToRgb(c.c2);
  return rgbToHex([r * 0.62, g * 0.62, b * 0.62]);
}

/**
 * Subtle time-of-day shading in the spirit of the XMB: full brightness around
 * noon, slightly dimmer late at night. Returns a multiplier in [0.88, 1].
 */
export function timeOfDayBrightness(date = new Date()): number {
  const h = date.getHours() + date.getMinutes() / 60;
  const k = (Math.cos(((h - 13) / 24) * Math.PI * 2) + 1) / 2; // 1 at 13:00, 0 at 01:00
  return 0.88 + 0.12 * k;
}
