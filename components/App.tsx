import { useEffect, useState } from "react";
import { registerServiceWorker } from "@/lib/install";
import { bump, winner, type Scores, type Team } from "@/lib/score";
import { buzz, play } from "@/lib/sound";
import {
  defaultSettings,
  load,
  save,
  type Saved,
  type Settings as S,
} from "@/lib/storage";
import { keepAwake } from "@/lib/wake";
import { Rules } from "./Rules";
import { Scorer } from "./Scorer";
import { Settings } from "./Settings";
import { Button, Sheet } from "./ui";

type Panel = "none" | "rules" | "settings" | "confirm" | "winner";

export function App() {
  const [saved, setSaved] = useState<Saved>(load);
  const [panel, setPanel] = useState<Panel>("none");
  const { settings, scores } = saved;
  const names = [
    settings.names[0].trim() || defaultSettings.names[0],
    settings.names[1].trim() || defaultSettings.names[1],
  ] as const;
  const won = winner(scores, settings.target);

  const update = (next: Saved) => {
    setSaved(next);
    save(next);
  };
  const setScores = (next: Scores) => update({ settings, scores: next });

  const add = (team: Team) => {
    // A finished game (also after a reload) answers a tap with the winner sheet.
    if (won !== null) return setPanel("winner");
    const next = bump(scores, team, 1, settings.target);
    setScores(next);
    const done = winner(next, settings.target) !== null;
    if (settings.vibrate) buzz(done ? [60, 80, 120] : 12);
    if (settings.sound) play(done ? "win" : "point");
    if (done) setPanel("winner");
  };

  const changeSettings = (patch: Partial<S>) => {
    const s = { ...settings, ...patch };
    // Switching from 30 to 15 keeps scores inside the new target (Settings asks before cutting).
    const clamp = (n: number) => Math.min(n, s.target);
    update({ settings: s, scores: [clamp(scores[0]), clamp(scores[1])] });
  };

  // A dialog's close event arrives after the next panel opened: only close the panel it belongs to.
  const closeIf = (p: Panel) => () =>
    setPanel((cur) => (cur === p ? "none" : cur));

  const restart = () => {
    setScores([0, 0]);
    setPanel("none");
  };

  // Outside systems: the offline worker, the page theme on <html> and the screen wake lock.
  useEffect(() => {
    if (process.env.NODE_ENV === "production") registerServiceWorker();
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = settings.theme;
  }, [settings.theme]);
  useEffect(() => keepAwake(settings.awake), [settings.awake]);

  return (
    <main className="mx-auto flex h-dvh w-full max-w-lg flex-col px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))]">
      <header className="flex h-12 shrink-0 items-center justify-between">
        <IconButton label="Reglas" onClick={() => setPanel("rules")}>
          <path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5m0-15v15m0 0A1.5 1.5 0 0 0 6.5 21H19" />
        </IconButton>
        <p className="text-sm text-apagado">a {settings.target}</p>
        <IconButton label="Ajustes" onClick={() => setPanel("settings")}>
          <path d="M4 7h10m4 0h2M4 17h4m4 0h8" />
          <circle cx="16" cy="7" r="2" />
          <circle cx="10" cy="17" r="2" />
        </IconButton>
      </header>

      <Scorer
        names={names}
        scores={scores}
        target={settings.target}
        style={settings.style}
        locked={won !== null}
        onAdd={add}
        onSub={(team) => setScores(bump(scores, team, -1, settings.target))}
      />

      <footer className="flex shrink-0 justify-center pt-3">
        <Button
          variant="quiet"
          onClick={() => setPanel("confirm")}
          disabled={scores[0] + scores[1] === 0}
          className="disabled:opacity-40"
        >
          Nuevo partido
        </Button>
      </footer>

      <Sheet
        open={panel === "rules"}
        onClose={closeIf("rules")}
        title="Reglamento"
        fixedHeight
      >
        <Rules />
      </Sheet>
      <Sheet
        open={panel === "settings"}
        onClose={closeIf("settings")}
        title="Ajustes"
      >
        <Settings
          settings={settings}
          scores={scores}
          teamNames={names}
          onChange={changeSettings}
        />
      </Sheet>
      <Sheet
        open={panel === "confirm"}
        onClose={closeIf("confirm")}
        title="¿Nuevo partido?"
      >
        <p className="text-apagado">
          Se borra el puntaje: {names[0]} {scores[0]}, {names[1]} {scores[1]}.
        </p>
        <div className="mt-6 grid grid-cols-2 gap-3">
          <Button variant="quiet" onClick={() => setPanel("none")}>
            Seguir jugando
          </Button>
          <Button onClick={restart}>Empezar de cero</Button>
        </div>
      </Sheet>
      <Sheet
        open={panel === "winner"}
        onClose={closeIf("winner")}
        title={won === null ? "" : `Ganó ${names[won]}`}
      >
        <p className="font-display text-5xl tabular-nums">
          {scores[0]} <span className="text-apagado">a</span> {scores[1]}
        </p>
        <div className="mt-8 grid grid-cols-2 gap-3">
          <Button variant="quiet" onClick={() => setPanel("settings")}>
            Ajustes
          </Button>
          <Button onClick={restart}>Revancha</Button>
        </div>
      </Sheet>
    </main>
  );
}

function IconButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="grid size-11 place-items-center rounded-full text-apagado transition-transform active:scale-90"
    >
      <svg
        viewBox="0 0 24 24"
        className="size-6"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        {children}
      </svg>
    </button>
  );
}
