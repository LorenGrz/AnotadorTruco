# Anotador de truco

A minimalist truco score keeper: matches in boxes of five, to 15 or 30 with malas and buenas, and
the full rulebook in tabs. It opens from the link, installs on the phone and works offline.

Live: https://lorengrz.github.io/AnotadorTruco/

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
- Design built around the matches, two warm themes (ADR 0010).

## Lessons learned

- A native `<dialog>` fires `close` after the next panel already opened: close a panel only if
  it is still the current one.
- Sizing the boxes from the height left on screen keeps a 30-point column visible on small phones.

## Next steps

- Show the theme before the app loads (a tiny inline script) to avoid the Noche flash in Papel.
