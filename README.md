# Rayyan Khan — Portfolio (PSP XMB edition)

A portfolio presented as a PlayStation Portable-style XrossMediaBar: power-on screen,
start-up animation, monthly theme colours, the moving wave, PSP-like sounds, and a
cross-shaped menu you drive with arrow keys, swipes, a mouse wheel or a gamepad.

Built with Next.js 16 (App Router), React 19 and TypeScript. No UI libraries: the
background is a small WebGL shader and every sound is synthesised with the Web Audio API.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
```

## Controls

| Action  | Keyboard            | Touch / mouse              | Gamepad        |
| ------- | ------------------- | -------------------------- | -------------- |
| Move    | Arrow keys          | Swipe, mouse wheel, click  | D-pad or stick |
| Enter   | Enter, Space, X     | Tap / click the selection  | A / Cross      |
| Back    | Esc, Backspace, O   | "○ Back" button            | B / Circle     |
| Options | T                   | "△ Options" button         | Y / Triangle   |

## Where things live

| Path | What it is |
| --- | --- |
| `lib/content.ts` | **All portfolio content** — categories, items, project pages, skills, contact links. Edit this to update the site. |
| `lib/themes.ts` | The PSP colours (12 monthly + 12 extra), sampled from a real PSP-3000 capture. |
| `lib/sound.ts` | Synthesised cursor / select / back clicks and the start-up chime. |
| `lib/settings.ts` | Visitor settings (theme, colour, key tone, volume, start-up, clock), saved in `localStorage`. |
| `components/psp/XMB.tsx` | The cross media bar: layout, navigation, sub-lists, option panel, dialogs. |
| `components/psp/BootSequence.tsx` | Start-up animation (timings follow the real PSP boot). |
| `components/psp/WaveCanvas.tsx` | WebGL background (Original waves, Classic lines, boot silk). |
| `components/psp/Icons.tsx` | PSP-style glyphs, project "game icons" and the boot logo. |
| `components/TextVersion.tsx` | Plain HTML version of all content for search engines, screen readers and no-JS visitors (`/#text-version`). |
| `public/projects/` | Project screenshots used as backgrounds and in project pages. |

## Résumé download

The Résumé item links to `public/Rayyan_Khan_Resume.pdf`. Until that file exists the
site shows a short message instead of a broken link.

## Notes

- Sounds are original sound-alikes generated in the browser; no Sony audio is used.
  Browsers only allow audio after a user gesture, which is why the site starts on the
  power-on screen (shown once per browser session; replay it from Settings › System Settings).
- The "By Month" colour follows the PSP: it changes with the calendar month.
