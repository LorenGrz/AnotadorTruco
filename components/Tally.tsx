import { halves, type Target } from "@/lib/score";
import type { Style } from "@/lib/storage";

// The order a box is built at the table: left, top, right, bottom, then the diagonal.
// Each stick: [x1, y1, x2, y2] with the head at (x2, y2), plus a small tilt so it looks laid by hand.
const STICKS: [number, number, number, number, number][] = [
  [14, 88, 14, 14, -1.5],
  [12, 13, 86, 13, 1],
  [87, 12, 87, 86, -1],
  [86, 87, 13, 87, 1.5],
  [20, 81, 80, 20, 0],
];

function MatchBox({ count }: { count: number }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className="size-full overflow-visible"
      aria-hidden
    >
      {STICKS.slice(0, count).map(([x1, y1, x2, y2, tilt], i) => (
        <g key={i} className="lay" transform={`rotate(${tilt} 50 50)`}>
          <line
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="var(--palo)"
            strokeWidth={6}
            strokeLinecap="round"
          />
          <ellipse
            cx={x2}
            cy={y2}
            rx={5.4}
            ry={6.6}
            fill="var(--cabeza)"
            transform={`rotate(${(Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI + 90} ${x2} ${y2})`}
          />
        </g>
      ))}
    </svg>
  );
}

// Four strokes and one across, drawn with a slight bow like a pen on paper.
const STROKES = [
  "M22 14 Q19 50 23 86",
  "M40 13 Q43 50 39 87",
  "M58 14 Q55 50 59 86",
  "M76 13 Q79 50 75 87",
  "M10 70 Q50 52 90 30",
];

function TallyBox({ count }: { count: number }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className="size-full overflow-visible"
      aria-hidden
    >
      {STROKES.slice(0, count).map((d, i) => (
        <path
          key={i}
          d={d}
          className="lay"
          fill="none"
          stroke="var(--tinta)"
          strokeWidth={6}
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
}

/** One team's column of boxes; playing to 30 it shows the line between malas and buenas. */
export function Tally({
  points,
  target,
  style,
}: {
  points: number;
  target: Target;
  style: Style;
}) {
  if (style === "numero")
    return (
      <span className="flex flex-col items-center gap-2">
        <span
          key={points}
          className="tick font-display text-[clamp(5rem,30vw,9rem)] leading-none tabular-nums"
        >
          {points}
        </span>
        {target === 30 && (
          <span className="text-sm text-apagado">
            {points > 15 ? "buenas" : "malas"}
          </span>
        )}
      </span>
    );

  const Box = style === "fosforos" ? MatchBox : TallyBox;
  // Boxes share the height left after the header, names, − and footer (~17rem): 7 rows at 30, 4 at 15.
  const size =
    target === 30
      ? "size-[min(24vw,calc((100dvh-17rem)/7.4),6.5rem)]"
      : "size-[min(28vw,calc((100dvh-17rem)/4),7.5rem)]";
  return (
    <div className="flex flex-col items-center">
      {halves(points, target).map((half, h) => (
        <div key={h} className="flex flex-col items-center">
          {h === 1 && (
            <div className="relative my-2 w-[min(32vw,8.5rem)] border-t border-veta">
              <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-fondo px-2 text-xs leading-5 text-apagado">
                buenas
              </span>
            </div>
          )}
          {half.map((count, i) => (
            <div key={i} className={`my-[0.6dvh] ${size}`}>
              <Box count={count} />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
