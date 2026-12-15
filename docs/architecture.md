# Architecture - AnotadorTruco

## Overview

A static, client-only Next.js page: one score keeper screen with two sheets (rulebook and
settings). State is the current game and settings, kept in localStorage. A hand-written service
worker makes it work offline after the first visit (ADR 0009).

## Modules / boundaries

- `lib/` is pure logic with no React: `score.ts` (scoring and box layout), `storage.ts` (the
  localStorage boundary, validated by `parseSaved`), `rules.ts` (rulebook data), `wake.ts`,
  `sound.ts`, `install.ts`.
- `components/` is the UI: `App` owns state and handlers; the others take props.
- `app/` only wires the page and fonts.

## Data model

`Saved = { settings: Settings; scores: [number, number] }` in `lib/storage.ts`, under the key
`anotador:v1`.

## Key flows

- Scoring: a tap on a column calls `App.add` → `bump` (clamped to the target) → save; reaching
  the target opens the winner sheet and locks the columns until − or a new game.
- Settings: `App.changeSettings` merges the patch and clamps the scores to the target. Before switching 30 → 15 with a team past 15 (`cutBy` in `lib/score.ts`), `Settings` shows a warning and cuts only on «Pasar a 15».

## External services

None. Fonts are self-hosted by `next/font` at build time.

## Env vars

None.

## Deploy

GitHub Pages via `.github/workflows/deploy.yml` on every push to `main` (static export to
`out/`, basePath `/AnotadorTruco`).
