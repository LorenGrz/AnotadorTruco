import type { Scores, Target, Team } from "@/lib/score";
import type { Style } from "@/lib/storage";
import { Tally } from "./Tally";

/** The two columns. Tapping anywhere in a column adds a point (or, once the game is over, shows the result); the − below takes one back. */
export function Scorer({
  names,
  scores,
  target,
  style,
  locked,
  onAdd,
  onSub,
}: {
  names: readonly [string, string];
  scores: Scores;
  target: Target;
  style: Style;
  locked: boolean;
  onAdd: (team: Team) => void;
  onSub: (team: Team) => void;
}) {
  return (
    <div className="relative grid flex-1 grid-cols-2">
      <div
        aria-hidden
        className="absolute inset-y-4 left-1/2 border-l border-veta"
      />
      {([0, 1] as const).map((team) => (
        <div key={team} className="flex min-h-0 flex-col items-center">
          <button
            type="button"
            onClick={() => onAdd(team)}
            aria-label={`${locked ? "Ver el resultado" : `Sumar un punto a ${names[team]}`}. ${names[team]} tiene ${scores[team]}.`}
            className="flex w-full flex-1 flex-col items-center gap-2 rounded-3xl px-2 pt-2 transition-colors active:bg-mesa/60"
          >
            <span className="flex max-w-full items-baseline gap-2">
              <span className="truncate font-display text-2xl">
                {names[team]}
              </span>
              {style !== "numero" && (
                <span
                  key={scores[team]}
                  className="tick font-display text-2xl text-acento tabular-nums"
                >
                  {scores[team]}
                </span>
              )}
            </span>
            <span className="flex flex-1 items-start justify-center pt-2">
              <Tally points={scores[team]} target={target} style={style} />
            </span>
          </button>
          <button
            type="button"
            onClick={() => onSub(team)}
            disabled={scores[team] === 0}
            aria-label={`Restar un punto a ${names[team]}`}
            className="mt-2 grid size-13 place-items-center rounded-full border border-veta text-2xl text-apagado transition-transform active:scale-90 disabled:opacity-30"
          >
            <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
              <path
                d="M5 12h14"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      ))}
    </div>
  );
}
