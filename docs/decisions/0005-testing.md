# 0005. Testing

## Status

Accepted

## Date

2026-12-15

## Context

Decided in the project-init interview for AnotadorTruco.

## Decision

Vitest unit tests for scoring, match boxes and storage parsing; component test for the scorer; manual mobile browser check. The scoring rules that can break silently are pure and cheap to test.

## Alternatives considered

- Playwright e2e: more setup than this game needs now

## Consequences

<!-- Fill in: what gets easier or harder, and what to revisit. -->
