# AnotadorTruco - Repository Context

<!-- Keep this file <= 60 lines: AGENTS.md tells every session to read it first, so keep it short. -->

## Purpose

Minimalist truco score keeper with matches, to 15 or 30, rulebook included. Live: https://lorengrz.github.io/AnotadorTruco/

## Stack

Next.js 16 static export (basePath `/AnotadorTruco`), React 19, Tailwind v4, Vitest 5 (Node 22), pnpm.

## Commands

See AGENTS.md for the full table (dev/test/lint/typecheck/format/format:check).

## Architecture

- `lib/score.ts` (`bump` clamped 0..target, `winner`, `boxes`/`halves` for the match boxes and the malas/buenas split), `lib/storage.ts` (`parseSaved` validates localStorage `anotador:v1`: settings + scores), `lib/rules.ts` (rulebook data), `lib/wake.ts` (screen wake lock), `lib/install.ts` (install prompt, iOS check, SW registration), `lib/sound.ts`.
- `components/App.tsx`: owns `Saved` and the open panel (`none | rules | settings | confirm | winner`); `Scorer` (two tap columns + −), `Tally` (match box / tally SVG / number), `Rules` (tabs), `Settings`, `ui.tsx` (`Button`, `IconButton`, `Segmented`, `Switch`, `Sheet`, `Field`, `AutoHeight`, `arrowKeys`, `observeSize`).
- `public/sw.js` + `manifest.webmanifest`: installable and offline (ADR 0009).

## Conventions

See the stack conventions section in AGENTS.md for stack-specific rules.

## Known issues

- Offline needs one online visit first (the page hands the worker its loaded files).

## Repo facts

- Owner: LorenGrz
- Base branch: main (light flow, ADR 0008) — rules: "Workflow contract" in AGENTS.md
- Deploy: GitHub Pages via `.github/workflows/deploy.yml` on push to main

Last validated: 2026-12-15
