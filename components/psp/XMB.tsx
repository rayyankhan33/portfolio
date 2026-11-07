"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { CATEGORIES, PERSON, START, type Item, type ItemAction, type Row } from "@/lib/content";
import { SETTING_OPTIONS, settingLabel, type SettingKey, type Settings } from "@/lib/settings";
import { monthColor, swatchFor } from "@/lib/themes";
import { sound } from "@/lib/sound";
import { useMediaQuery } from "@/lib/hooks";
import { ButtonGlyph, Glyph, ProjectIcon, RowDisc, type ButtonGlyphName } from "./Icons";
import DetailScreen from "./DetailScreen";

export type Action = "up" | "down" | "left" | "right" | "confirm" | "back" | "options";
type Mode = "xmb" | "sub" | "detail";
type Panel =
  | null
  | { kind: "setting"; key: SettingKey; index: number }
  | { kind: "actions"; index: number; actions: ItemAction[] };

// Layout, in PSP pixels (1 unit = var(--u)). Measured from a PSP-3000 capture.
const CAT_PITCH = 82;
const ITEM_PITCH = 64;
const THUMB_FIRST = 80;
const ABOVE_PITCH = 62;
const OPT_PITCH = 23;

const NO_ROWS: Row[] = [];
const vars = (o: Record<string, string | number>) => o as CSSProperties;
const clampMove = (n: number, len: number, d: number) => Math.max(0, Math.min(len - 1, n + d));

const KEYMAP: Record<string, Action> = {
  ArrowUp: "up",
  ArrowDown: "down",
  ArrowLeft: "left",
  ArrowRight: "right",
  Enter: "confirm",
  " ": "confirm",
  x: "confirm",
  X: "confirm",
  Escape: "back",
  Backspace: "back",
  o: "back",
  O: "back",
  t: "options",
  T: "options",
};

type Props = {
  settings: Settings;
  onPreview: (key: SettingKey, value: string | null) => void;
  onCommit: (key: SettingKey, value: string) => void;
  onReplayBoot: () => void;
  autoFocus?: boolean;
};

function rowValue(r: Row, s: Settings): string {
  if (!r.setting) return r.value ?? "";
  if (r.setting === "color" && s.color === "month") return `By Month · ${monthColor().name}`;
  return settingLabel(r.setting, s[r.setting]);
}

type Nav = {
  cat: number;
  sel: number[];
  mode: Mode;
  rowSel: Record<string, number>;
  panel: Panel;
  dialog: string | null;
};

function initialNav(): Nav {
  const cat = Math.max(0, CATEGORIES.findIndex((c) => c.id === START.category));
  return {
    cat,
    sel: CATEGORIES.map((c) => (c.id === START.category ? Math.max(0, c.items.findIndex((i) => i.id === START.item)) : 0)),
    mode: "xmb",
    rowSel: {},
    panel: null,
    dialog: null,
  };
}

const current = (n: Nav) => {
  const category = CATEGORIES[n.cat];
  const itemIndex = n.sel[n.cat];
  const item = category.items[itemIndex];
  const rows = item.rows ?? NO_ROWS;
  return { category, itemIndex, item, rows, row: n.rowSel[item.id] ?? 0 };
};

export default function XMB({ settings, onPreview, onCommit, onReplayBoot, autoFocus }: Props) {
  // Navigation state lives in React state for rendering, mirrored in a ref that
  // input handlers read and write synchronously, so several inputs arriving
  // before the next render (fast swipes, key repeat) each see the latest state.
  const [nav, setNavState] = useState<Nav>(initialNav);
  const navRef = useRef<Nav>(nav);
  const setNav = useCallback((patch: Partial<Nav>) => {
    const next = { ...navRef.current, ...patch };
    navRef.current = next;
    setNavState(next);
  }, []);

  const [dwell, setDwell] = useState<string | null>(null);
  const [seen, setSeen] = useState<string[]>([]);
  const [resumeOk, setResumeOk] = useState<boolean | null>(null);
  const [touched, setTouched] = useState(false);
  const coarse = useMediaQuery("(pointer: coarse)");

  const rootRef = useRef<HTMLDivElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);
  const scrollTargetRef = useRef<{ top: number; time: number } | null>(null);
  const swipedRef = useRef(false);

  const { cat, mode, panel, dialog } = nav;
  const { category, itemIndex, item, rows, row } = current(nav);

  // ---------------------------------------------------------------- helpers
  const openHref = useCallback(
    (href: string) => {
      if (href === PERSON.resume && resumeOk === false) {
        sound.play("error");
        setNav({ dialog: "The résumé PDF isn't available right now. Email or LinkedIn will reach Rayyan directly." });
        return;
      }
      if (href.startsWith("mailto:")) {
        window.location.href = href;
        return;
      }
      window.open(href, "_blank", "noopener,noreferrer");
    },
    [resumeOk, setNav],
  );

  const runAction = useCallback(
    (a: ItemAction) => {
      if (a.href) {
        openHref(a.href);
        return;
      }
      if (a.copy) {
        const text = a.copy;
        if (navigator.clipboard?.writeText) {
          navigator.clipboard.writeText(text).then(
            () => setNav({ dialog: "Copied to the clipboard." }),
            () => setNav({ dialog: text }),
          );
        } else {
          setNav({ dialog: text });
        }
      }
    },
    [openHref, setNav],
  );

  const openItem = useCallback(
    (it: Item) => {
      if (it.kind === "sub") {
        setNav({ mode: "sub" });
        sound.play("decide");
      } else if (it.kind === "detail") {
        setNav({ mode: "detail" });
        sound.play("decide");
        scrollTargetRef.current = null;
        requestAnimationFrame(() => detailRef.current?.scrollTo({ top: 0 }));
      } else if (it.href) {
        sound.play("decide");
        openHref(it.href);
      }
    },
    [openHref, setNav],
  );

  const openActions = useCallback(
    (it: Item) => {
      if (!it.actions?.length) return;
      setNav({ panel: { kind: "actions", index: 0, actions: it.actions } });
      sound.play("options");
    },
    [setNav],
  );

  const activateRow = useCallback(
    (r: Row | undefined) => {
      if (!r) return;
      if (r.setting) {
        const opts = SETTING_OPTIONS[r.setting];
        const idx = Math.max(0, opts.findIndex((o) => o.value === settings[r.setting as SettingKey]));
        setNav({ panel: { kind: "setting", key: r.setting, index: idx } });
        sound.play("decide");
      } else if (r.action === "replay-boot") {
        sound.play("decide");
        onReplayBoot();
      } else if (r.href) {
        sound.play("decide");
        openHref(r.href);
      }
    },
    [settings, onReplayBoot, openHref, setNav],
  );

  // ------------------------------------------------------------ the input core
  const act = useCallback(
    (a: Action) => {
      setTouched(true);
      const n = navRef.current;
      const { category: cCat, itemIndex: cIdx, item: cItem, rows: cRows, row: cRow } = current(n);

      if (n.dialog) {
        if (a === "confirm" || a === "back") {
          setNav({ dialog: null });
          sound.play(a === "confirm" ? "decide" : "back");
        }
        return;
      }

      const p = n.panel;
      if (p) {
        if (p.kind === "setting") {
          const opts = SETTING_OPTIONS[p.key];
          if (a === "up" || a === "down") {
            const idx = clampMove(p.index, opts.length, a === "up" ? -1 : 1);
            if (idx !== p.index) {
              setNav({ panel: { ...p, index: idx } });
              if (p.key === "volume") sound.setVolume(opts[idx].value as Settings["volume"]);
              onPreview(p.key, opts[idx].value);
              sound.play("cursor");
            }
          } else if (a === "confirm" || a === "right") {
            onCommit(p.key, opts[p.index].value);
            setNav({ panel: null });
            sound.play("decide");
          } else if (a === "back" || a === "left") {
            if (p.key === "volume") sound.setVolume(settings.volume);
            onPreview(p.key, null);
            setNav({ panel: null });
            sound.play("back");
          }
        } else {
          if (a === "up" || a === "down") {
            const idx = clampMove(p.index, p.actions.length, a === "up" ? -1 : 1);
            if (idx !== p.index) {
              setNav({ panel: { ...p, index: idx } });
              sound.play("cursor");
            }
          } else if (a === "confirm" || a === "right") {
            const chosen = p.actions[p.index];
            setNav({ panel: null });
            sound.play("decide");
            runAction(chosen);
          } else if (a === "back" || a === "left" || a === "options") {
            setNav({ panel: null });
            sound.play("back");
          }
        }
        return;
      }

      if (n.mode === "xmb") {
        if (a === "left" || a === "right") {
          const c = clampMove(n.cat, CATEGORIES.length, a === "left" ? -1 : 1);
          if (c !== n.cat) {
            setNav({ cat: c });
            sound.play("cursor");
          }
        } else if (a === "up" || a === "down") {
          const i = clampMove(cIdx, cCat.items.length, a === "up" ? -1 : 1);
          if (i !== cIdx) {
            setNav({ sel: n.sel.map((v, k) => (k === n.cat ? i : v)) });
            sound.play("cursor");
          }
        } else if (a === "confirm") {
          openItem(cItem);
        } else if (a === "options") {
          openActions(cItem);
        }
        return;
      }

      if (n.mode === "sub") {
        if (a === "up" || a === "down") {
          const r = clampMove(cRow, cRows.length, a === "up" ? -1 : 1);
          if (r !== cRow) {
            setNav({ rowSel: { ...n.rowSel, [cItem.id]: r } });
            sound.play("cursor");
          }
        } else if (a === "confirm" || a === "right") {
          activateRow(cRows[cRow]);
        } else if (a === "back" || a === "left") {
          setNav({ mode: "xmb" });
          sound.play("back");
        }
        return;
      }

      // detail
      if (a === "up" || a === "down") {
        const el = detailRef.current;
        if (el) {
          // successive presses add up instead of interrupting each other's smooth scroll
          const now = performance.now();
          const prev = scrollTargetRef.current;
          const base = prev && now - prev.time < 450 ? prev.top : el.scrollTop;
          const step = (a === "up" ? -1 : 1) * Math.max(80, el.clientHeight * 0.22);
          const top = Math.max(0, Math.min(el.scrollHeight - el.clientHeight, base + step));
          scrollTargetRef.current = { top, time: now };
          el.scrollTo({ top, behavior: "smooth" });
        }
      } else if (a === "confirm") {
        const primary = cItem.detail?.primary;
        if (primary) {
          sound.play("decide");
          openHref(primary.href);
        }
      } else if (a === "options") {
        openActions(cItem);
      } else if (a === "back" || a === "left") {
        setNav({ mode: "xmb" });
        sound.play("back");
      }
    },
    [settings.volume, onPreview, onCommit, runAction, openItem, openActions, activateRow, openHref, setNav],
  );

  const actRef = useRef(act);
  useEffect(() => {
    actRef.current = act;
  }, [act]);

  // ---------------------------------------------------------------- effects
  useEffect(() => {
    if (autoFocus) rootRef.current?.focus({ preventScroll: true });
  }, [autoFocus]);

  useEffect(() => {
    let alive = true;
    fetch(PERSON.resume, { method: "HEAD" })
      .then((r) => alive && setResumeOk(r.ok && !(r.headers.get("content-type") ?? "").includes("text/html")))
      .catch(() => alive && setResumeOk(false));
    return () => {
      alive = false;
    };
  }, []);

  // PIC1: after resting on a project for a moment its artwork fills the background.
  useEffect(() => {
    if (!item.pic && !item.art) return;
    const id = item.id;
    const t = window.setTimeout(
      () => {
        setDwell(id);
        setSeen((s) => (s.includes(id) ? s : [...s, id]));
      },
      mode === "detail" ? 0 : 520,
    );
    return () => window.clearTimeout(t);
  }, [item.id, item.pic, item.art, mode]);
  const picVisible = dwell === item.id && (mode === "xmb" || mode === "detail") && (!!item.pic || !!item.art);

  // keyboard
  useEffect(() => {
    let last = 0;
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      const target = e.target as HTMLElement | null;
      // leave the keyboard alone while the text version is open
      if (target?.closest(".textver, .skip-link") || window.location.hash === "#text-version") return;
      if (target && target !== rootRef.current && target.closest("a[href], button:not([tabindex='-1']), input, textarea, select")) {
        if (!rootRef.current?.contains(target)) return;
      }
      const a = KEYMAP[e.key];
      if (!a) return;
      e.preventDefault();
      sound.unlock();
      const now = performance.now();
      if (e.repeat && now - last < 75) return;
      last = now;
      actRef.current(a);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // wheel + touch swipes on the XMB surface
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    let acc = 0;
    let accX = 0;
    let lastStep = 0;
    let idle = 0;
    const onWheel = (e: WheelEvent) => {
      if ((e.target as HTMLElement).closest(".detail-scroll")) return;
      e.preventDefault();
      const horizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey;
      const d = e.deltaMode === 1 ? (horizontal ? e.deltaX || e.deltaY : e.deltaY) * 32 : horizontal ? e.deltaX || e.deltaY : e.deltaY;
      window.clearTimeout(idle);
      idle = window.setTimeout(() => {
        acc = 0;
        accX = 0;
      }, 180);
      const now = performance.now();
      if (horizontal) accX += d;
      else acc += d;
      if (now - lastStep < 85) return;
      if (Math.abs(acc) >= 40) {
        actRef.current(acc > 0 ? "down" : "up");
        acc = 0;
        lastStep = now;
      } else if (Math.abs(accX) >= 40) {
        actRef.current(accX > 0 ? "right" : "left");
        accX = 0;
        lastStep = now;
      }
    };

    let sx = 0;
    let sy = 0;
    let usedX = 0;
    let usedY = 0;
    let axis: "x" | "y" | null = null;
    let tracking = false;
    const onDown = (e: PointerEvent) => {
      sound.unlock();
      if (e.pointerType === "mouse") return;
      if ((e.target as HTMLElement).closest(".detail-scroll, .opt-panel, .hintbar, .dialog")) return;
      tracking = true;
      swipedRef.current = false;
      sx = e.clientX;
      sy = e.clientY;
      usedX = 0;
      usedY = 0;
      axis = null;
    };
    const onMove = (e: PointerEvent) => {
      if (!tracking) return;
      const dx = e.clientX - sx;
      const dy = e.clientY - sy;
      if (!axis) {
        if (Math.hypot(dx, dy) < 10) return;
        axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
        swipedRef.current = true;
      }
      if (axis === "x") {
        const step = 54;
        while (dx - usedX <= -step) {
          usedX -= step;
          actRef.current("right");
        }
        while (dx - usedX >= step) {
          usedX += step;
          actRef.current("left");
        }
      } else {
        const step = 46;
        while (dy - usedY <= -step) {
          usedY -= step;
          actRef.current("down");
        }
        while (dy - usedY >= step) {
          usedY += step;
          actRef.current("up");
        }
      }
    };
    const onUp = () => {
      tracking = false;
      window.setTimeout(() => {
        swipedRef.current = false;
      }, 30);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, []);

  // gamepads (D-pad / stick, A or Cross = enter, B or Circle = back, Y or Triangle = options)
  useEffect(() => {
    let raf = 0;
    const held: Record<string, number> = {};
    const poll = () => {
      raf = requestAnimationFrame(poll);
      const pads = navigator.getGamepads?.() ?? [];
      const pad = Array.from(pads).find(Boolean);
      if (!pad) return;
      const ax = pad.axes[0] ?? 0;
      const ay = pad.axes[1] ?? 0;
      const state: Record<Action, boolean> = {
        up: !!pad.buttons[12]?.pressed || ay < -0.6,
        down: !!pad.buttons[13]?.pressed || ay > 0.6,
        left: !!pad.buttons[14]?.pressed || ax < -0.6,
        right: !!pad.buttons[15]?.pressed || ax > 0.6,
        confirm: !!pad.buttons[0]?.pressed,
        back: !!pad.buttons[1]?.pressed,
        options: !!pad.buttons[3]?.pressed,
      };
      const now = performance.now();
      (Object.keys(state) as Action[]).forEach((k) => {
        if (state[k]) {
          const since = held[k];
          const repeatable = k === "up" || k === "down" || k === "left" || k === "right";
          if (since === undefined) {
            held[k] = now;
            actRef.current(k);
          } else if (repeatable && now - since > 380) {
            held[k] = now - 380 + 85;
            actRef.current(k);
          }
        } else {
          delete held[k];
        }
      });
    };
    const start = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(poll);
    };
    window.addEventListener("gamepadconnected", start);
    if (Array.from(navigator.getGamepads?.() ?? []).some(Boolean)) start();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("gamepadconnected", start);
    };
  }, []);

  // ------------------------------------------------------------- click paths
  const clickCategory = (i: number) => {
    const n = navRef.current;
    if (swipedRef.current || n.panel || n.dialog) return;
    setTouched(true);
    if (n.mode !== "xmb") {
      if (i === n.cat) act("back");
      return;
    }
    if (i !== n.cat) {
      setNav({ cat: i });
      sound.play("cursor");
    }
  };

  const clickItem = (ci: number, ii: number) => {
    const n = navRef.current;
    if (swipedRef.current || n.panel || n.dialog || ci !== n.cat) return;
    setTouched(true);
    const { itemIndex: cIdx, item: cItem } = current(n);
    if (n.mode === "sub") {
      setNav({ mode: "xmb", sel: n.sel.map((v, k) => (k === n.cat ? ii : v)) });
      sound.play("back");
      return;
    }
    if (n.mode !== "xmb") return;
    if (ii === cIdx) openItem(cItem);
    else {
      setNav({ sel: n.sel.map((v, k) => (k === n.cat ? ii : v)) });
      sound.play("cursor");
    }
  };

  const clickRow = (ri: number) => {
    const n = navRef.current;
    if (swipedRef.current || n.panel || n.dialog) return;
    const { item: cItem, rows: cRows, row: cRow } = current(n);
    if (ri === cRow) activateRow(cRows[ri]);
    else {
      setNav({ rowSel: { ...n.rowSel, [cItem.id]: ri } });
      sound.play("cursor");
    }
  };

  const clickOption = (oi: number) => {
    const p = navRef.current.panel;
    if (!p) return;
    if (oi === p.index) {
      act("confirm");
      return;
    }
    if (p.kind === "setting") {
      const opts = SETTING_OPTIONS[p.key];
      setNav({ panel: { ...p, index: oi } });
      if (p.key === "volume") sound.setVolume(opts[oi].value as Settings["volume"]);
      onPreview(p.key, opts[oi].value);
    } else {
      setNav({ panel: { ...p, index: oi } });
    }
    sound.play("cursor");
  };

  // ---------------------------------------------------------------- render
  const hints: { glyph: ButtonGlyphName; label: string; action: Action }[] = [];
  if (dialog) hints.push({ glyph: "cross", label: "OK", action: "confirm" });
  else if (panel) {
    hints.push({ glyph: "cross", label: "Enter", action: "confirm" }, { glyph: "circle", label: "Back", action: "back" });
  } else if (mode === "xmb") {
    hints.push({ glyph: "cross", label: item.kind === "link" ? "Open" : "Enter", action: "confirm" });
    if (item.actions?.length) hints.push({ glyph: "triangle", label: "Options", action: "options" });
  } else if (mode === "sub") {
    const r = rows[row];
    if (r?.setting || r?.action || r?.href) hints.push({ glyph: "cross", label: "Enter", action: "confirm" });
    hints.push({ glyph: "circle", label: "Back", action: "back" });
  } else {
    if (item.detail?.primary) hints.push({ glyph: "cross", label: item.detail.primary.label, action: "confirm" });
    if (item.actions?.length) hints.push({ glyph: "triangle", label: "Options", action: "options" });
    hints.push({ glyph: "circle", label: "Back", action: "back" });
  }

  let live = `${category.label}. ${item.label}${item.sublabel ? `, ${item.sublabel}` : ""}. ${itemIndex + 1} of ${category.items.length}.`;
  if (mode === "sub" && rows[row]) live = `${rows[row].label}${rowValue(rows[row], settings) ? `: ${rowValue(rows[row], settings)}` : ""}.`;
  if (mode === "detail") live = `${item.detail?.title ?? item.label}. Use arrow keys to scroll, Escape to go back.`;
  if (panel?.kind === "setting") live = SETTING_OPTIONS[panel.key][panel.index].label;
  if (panel?.kind === "actions") live = panel.actions[panel.index].label;
  if (dialog) live = dialog;

  const subRows = mode === "sub" ? rows : [];
  const selRowHasDesc = !!subRows[row]?.description;

  return (
    <div
      ref={rootRef}
      className="xmb"
      data-mode={mode}
      data-panel={panel ? "open" : undefined}
      tabIndex={0}
      role="application"
      aria-roledescription="Cross media bar"
      aria-label="Rayyan Khan's portfolio. Use the arrow keys to move, Enter to open, Escape to go back, T for options."
    >
      {/* PIC1 layer */}
      <div className="pic1" data-on={picVisible ? "1" : "0"} aria-hidden="true">
        {CATEGORIES.flatMap((c) => c.items)
          .filter((it) => (it.pic || it.art) && seen.includes(it.id))
          .map((it) => (
            <div key={it.id} className="pic1-img" data-on={picVisible && it.id === item.id ? "1" : "0"}>
              {it.pic ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={it.pic} alt="" loading="lazy" decoding="async" />
              ) : it.art ? (
                <ProjectIcon art={it.art} className="pic1-art" />
              ) : null}
            </div>
          ))}
        <div className="pic1-shade" />
      </div>

      {/* category row */}
      <div className="xmb-layer" aria-hidden="true">
        {CATEGORIES.map((c, i) => {
          const off = i - cat;
          const selected = off === 0;
          const hidden = mode !== "xmb" && !selected;
          return (
            <button
              key={c.id}
              type="button"
              tabIndex={-1}
              className="cat"
              data-sel={selected ? "1" : "0"}
              data-hidden={hidden ? "1" : "0"}
              style={vars({ "--dx": off * CAT_PITCH })}
              onClick={() => clickCategory(i)}
            >
              <Glyph name={c.icon} className="cat-icon" />
              <span className="cat-label">{c.label}</span>
            </button>
          );
        })}

        {/* item columns */}
        {CATEGORIES.map((c, ci) => {
          const off = ci - cat;
          const active = off === 0;
          const s = nav.sel[ci];
          return (
            <div
              key={c.id}
              className="col"
              data-active={active ? "1" : "0"}
              data-thumbs={c.thumbs ? "1" : "0"}
              style={vars({ "--dx": off * CAT_PITCH })}
            >
              {c.items.map((it, ii) => {
                const k = ii - s;
                // big "game icon" thumbnails sit a little lower so they clear the category label
                const first = c.thumbs ? THUMB_FIRST : ITEM_PITCH;
                const y = k >= 0 ? first + ITEM_PITCH * k : ABOVE_PITCH * k;
                const isSel = k === 0;
                return (
                  <button
                    key={it.id}
                    type="button"
                    tabIndex={-1}
                    className="item"
                    data-sel={isSel ? "1" : "0"}
                    data-above={k < 0 ? "1" : "0"}
                    style={vars({ "--y": y })}
                    onClick={() => clickItem(ci, ii)}
                  >
                    <span className="item-icon">
                      {it.art ? <ProjectIcon art={it.art} className="thumb" /> : it.icon ? <Glyph name={it.icon} /> : null}
                    </span>
                    <span className="item-text">
                      <span className="item-label">{it.label}</span>
                      {it.sublabel && <span className="item-sub">{it.sublabel}</span>}
                    </span>
                  </button>
                );
              })}
            </div>
          );
        })}

        {/* ◀ marker between the parent icon and the sub list */}
        <span className="marker" data-on={mode === "sub" ? "1" : "0"} />

        {/* sub list rows */}
        <div className="sub" data-on={mode === "sub" ? "1" : "0"}>
          {subRows.map((r, ri) => {
            // row pitch and the room left for the selected row's description are
            // CSS variables (--sub-pitch, --desc-h) so phones can space rows wider
            const k = ri - row;
            const d = k > 0 && selRowHasDesc ? 1 : 0;
            const value = rowValue(r, settings);
            const swatch = r.setting === "color" ? swatchFor(settings.color) : null;
            return (
              <button
                key={r.id}
                type="button"
                tabIndex={-1}
                className="row"
                data-sel={k === 0 ? "1" : "0"}
                style={vars({ "--k": k, "--d": d })}
                onClick={() => clickRow(ri)}
              >
                <RowDisc kind={r.setting || r.action ? "wrench" : r.href ? "link" : "dot"} />
                <span className="row-main">
                  <span className="row-label">{r.label}</span>
                  {value && (
                    <span className="row-value">
                      {swatch && <i className="row-swatch" style={{ background: swatch }} />}
                      {value}
                    </span>
                  )}
                </span>
                {k === 0 && r.description && <span className="row-desc">{r.description}</span>}
              </button>
            );
          })}
        </div>
      </div>

      {/* information screen */}
      <DetailScreen item={mode === "detail" ? item : null} scrollRef={detailRef} />

      {/* option panel (setting values / triangle menu) */}
      <div className="opt-panel" data-on={panel ? "1" : "0"} aria-hidden={!panel}>
        <button type="button" tabIndex={-1} className="opt-backdrop" aria-label="Close" onClick={() => act("back")} />
        <div className="opt-sheet">
          {panel?.kind === "setting" &&
            SETTING_OPTIONS[panel.key].map((o, oi) => (
              <button
                key={o.value}
                type="button"
                tabIndex={-1}
                className="opt"
                data-sel={oi === panel.index ? "1" : "0"}
                style={vars({ "--y": (oi - panel.index) * OPT_PITCH })}
                onClick={() => clickOption(oi)}
              >
                {panel.key === "color" && <i className="opt-swatch" style={{ background: swatchFor(o.value) }} />}
                <span>{o.label}</span>
              </button>
            ))}
          {panel?.kind === "actions" &&
            panel.actions.map((o, oi) => (
              <button
                key={o.label}
                type="button"
                tabIndex={-1}
                className="opt"
                data-sel={oi === panel.index ? "1" : "0"}
                style={vars({ "--y": (oi - panel.index) * OPT_PITCH })}
                onClick={() => clickOption(oi)}
              >
                <span>{o.label}</span>
              </button>
            ))}
        </div>
      </div>

      {/* message dialog */}
      {dialog && (
        <div className="dialog" role="alertdialog" aria-live="assertive">
          <div className="dialog-band">
            <p>{dialog}</p>
            <button type="button" tabIndex={-1} className="dialog-ok" onClick={() => act("confirm")}>
              <ButtonGlyph name="cross" /> OK
            </button>
          </div>
        </div>
      )}

      {/* button hints */}
      <div className="hintbar" aria-hidden="true">
        {hints.map((h) => (
          <button key={h.glyph + h.label} type="button" tabIndex={-1} className="hint" onClick={() => act(h.action)}>
            <ButtonGlyph name={h.glyph} />
            <span>{h.label}</span>
          </button>
        ))}
      </div>

      {!touched && mode === "xmb" && (
        <p className="tip" aria-hidden="true">
          {coarse ? "Swipe to move · Tap to open" : "Arrow keys to move · Enter to open · Esc to go back"}
        </p>
      )}

      <p className="sr-only" aria-live="polite">
        {live}
      </p>
    </div>
  );
}
