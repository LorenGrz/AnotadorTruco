# Anotador de truco

A minimalist truco score keeper: matches in boxes of five, to 15 or 30 with malas and buenas, and
the full rulebook in tabs. It opens from the link, installs on the phone and works offline.

Live: https://lorengrz.github.io/AnotadorTruco/

## What it does

- Tap a column to add a point, − to take one off. Matches, hand-drawn strokes or just the number.
- Plays to 15 or 30. Switching from 30 to 15 warns first, and only if a score would be cut.
- Winner sheet with Revancha; Nuevo partido asks first; the game survives a reload.
- Team names, two warm themes (Noche, Papel) or the system's, and toggles for keeping the screen on
  (on by default), vibration and sound.
- Rules and settings open in sheets that slide up and back down. Rule tabs glide between each
  other and the sheet eases to each tab's height. Reduced motion turns the movement off.

## Stack

Next.js 16 static export, React 19, TypeScript, Tailwind v4, Vitest + Testing Library, pnpm. No
backend: the game and settings live in localStorage.

## Commands

| Command          | Purpose                               |
| ---------------- | ------------------------------------- |
| `pnpm dev`       | Run at `localhost:3000/AnotadorTruco` |
| `pnpm test`      | Unit and component tests (Node 22)    |
| `pnpm lint`      | Lint                                  |
| `pnpm typecheck` | Type-check                            |
| `pnpm build`     | Static export to `out/`               |

## Architecture decisions

- Static export on GitHub Pages and a hand-written service worker for offline (ADR 0006, 0009).
- Pure scoring logic in `lib/`, UI in `components/` (ADR 0002).
- Design built around the matches, two warm themes, motion only where it shows what changed
  (ADR 0010).

## Lessons learned

- A native `<dialog>` fires `close` after the next panel already opened: close a panel only if
  it is still the current one.
- Sizing the boxes from the height left on screen keeps a 30-point column visible on small phones.
- A sheet can only slide out if it is still in the page: keep it mounted for the slide, showing
  what it showed when it closed, or a restart redraws it on the way out.
- Measure with a `ResizeObserver`, not once on mount: a sheet that just opened has no size yet.
- An extra element in a tab row (the sliding pill) shifts index-based arrow-key focus: look tabs
  up by role.
- A global rule outside a CSS layer beats Tailwind utilities: the thin scrollbar lives in
  `@layer base` so a row can still hide its own.

## Next steps

- Show the theme before the app loads (a tiny inline script) to avoid the Noche flash in Papel.
- An Android APK, and maybe Play Store: wrap the live site (TWA) or bundle the app (Capacitor),
  still to decide.
