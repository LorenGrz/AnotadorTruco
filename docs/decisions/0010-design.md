# 0010. Warm, quiet design around the matches

## Status

Accepted

## Date

2026-12-15

## Context

Loren asked for a minimalist, warm scorer that looks very good, taking only the features of the
Truco Blyts scorer (Nos/Ellos columns, matches in boxes of five, + and −, Nuevo partido) and
redesigning the rest. The scorer is used at a table, often at night, glancing from a distance.

## Decision

- The matches are the one memorable element: cream sticks with red heads, drawn as SVG with a
  slight tilt per stick, laid left, top, right, bottom, then the diagonal. A new stick drops in
  (`.lay`); everything else stays still.
- Two themes as CSS variables on `<html data-theme>`: Noche (walnut `#211812`, amber accent, the
  default) and Papel (kraft `#e9dcc1`, ink, green felt accent); Sistema follows the phone.
- Type: Young Serif for names and numbers, Instrument Sans for text.
- The scorer fills the screen: tap anywhere in a column to add, − below it. Rules and settings
  open as bottom sheets (native `<dialog>`), so nothing distracts during play.
- Sheets slide up from the bottom edge and back down, and the backdrop fades with them, whichever way
  they close (the X, Esc, a tap outside): CSS transitions with `@starting-style` and discrete
  `display`/`overlay`. A browser without those opens and closes them at once.
- Switching rule tabs never jumps: the pill glides to the new tab and the text slides in from the side
  of the chosen tab. The Reglamento sheet keeps one height, its full 90dvh (`Sheet`'s `fixedHeight`), and its
  body scrolls only as far as the open tab's text. Loren asked for the tallest tab's height; stacking
  every tab in one grid cell gave that but let a short tab scroll into blank space, so the sheet takes
  the 90dvh cap instead: the same on a phone, where the longest tab is taller than that, and a blank
  strip at the bottom only on screens over about 1070px tall. Scrollbars are thin and in the theme's colors.
- Box size comes from the height left on screen, so all of a 30-point column fits on a 667px
  phone without scrolling.

## Alternatives considered

- A wood texture like the reference: heavy to load and reads as a skeuomorphic default.
- Bottom tab bar: always visible chrome on a screen that should only show the score.

## Consequences

- The theme is applied after the client loads, so a Papel user sees a frame of Noche on a cold
  start.
