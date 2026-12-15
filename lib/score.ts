export type Target = 15 | 30;
export type Team = 0 | 1;
export type Scores = readonly [number, number];

/** Adds `delta` to one team, kept between 0 and the target. */
export function bump(
  scores: Scores,
  team: Team,
  delta: number,
  target: Target,
): Scores {
  const next = Math.min(target, Math.max(0, scores[team] + delta));
  return team === 0 ? [next, scores[1]] : [scores[0], next];
}

/** Teams whose score would be cut by playing to `target` (e.g. going from 30 to 15). */
export const cutBy = (scores: Scores, target: Target): Team[] =>
  ([0, 1] as const).filter((t) => scores[t] > target);

export const winner = (scores: Scores, target: Target): Team | null =>
  scores[0] >= target ? 0 : scores[1] >= target ? 1 : null;

/** Matches in each box of five, e.g. 13 → [5, 5, 3], padded with empty boxes up to `slots`. */
export function boxes(points: number, slots: number): number[] {
  return Array.from({ length: slots }, (_, i) =>
    Math.min(5, Math.max(0, points - i * 5)),
  );
}

/**
 * The column as the table draws it: playing to 30 splits into malas (first 15) and buenas.
 * Playing to 15 is a single half.
 */
export function halves(points: number, target: Target): number[][] {
  if (target === 15) return [boxes(points, 3)];
  return [boxes(Math.min(points, 15), 3), boxes(Math.max(0, points - 15), 3)];
}
