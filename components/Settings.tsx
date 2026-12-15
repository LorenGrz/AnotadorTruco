import { useState } from "react";
import type { Scores, Target } from "@/lib/score";
import {
  defaultSettings,
  MAX_NAME,
  type Settings as S,
  type Style,
  type Theme,
} from "@/lib/storage";
import { InstallButton } from "./InstallButton";
import { Button, Field, Segmented, Switch } from "./ui";

export function Settings({
  settings,
  scores,
  teamNames,
  onChange,
}: {
  settings: S;
  scores: Scores;
  /** Names as shown on the scorer (a blank name already falls back to the default). */
  teamNames: readonly [string, string];
  onChange: (patch: Partial<S>) => void;
}) {
  const { names } = settings;
  // Going to 15 with a team past 15 cuts its score: ask first.
  const [confirmCut, setConfirmCut] = useState(false);
  const over = ([0, 1] as const).filter((i) => scores[i] > 15);
  const pickTarget = (target: Target) => {
    if (target === 15 && over.length > 0) return setConfirmCut(true);
    setConfirmCut(false);
    onChange({ target });
  };
  const rename = (i: 0 | 1, v: string) =>
    onChange({ names: i === 0 ? [v, names[1]] : [names[0], v] });

  return (
    <div className="flex flex-col">
      <Field label="Partido">
        <Segmented<Target>
          label="Puntos del partido"
          value={settings.target}
          onChange={pickTarget}
          options={[
            { value: 15, label: "A 15" },
            { value: 30, label: "A 30" },
          ]}
        />
        {confirmCut && (
          <div role="alert" className="flex flex-col gap-3 pt-1">
            <p className="leading-relaxed">
              {over
                .map((i) => `${teamNames[i]} tiene ${scores[i]}`)
                .join(" y ")}
              . Si pasás a 15, {over.length > 1 ? "quedan" : "queda"} en 15 y
              esos puntos no vuelven.
            </p>
            <div className="grid grid-cols-2 gap-3">
              <Button variant="quiet" onClick={() => setConfirmCut(false)}>
                Seguir a 30
              </Button>
              <Button
                onClick={() => {
                  setConfirmCut(false);
                  onChange({ target: 15 });
                }}
              >
                Pasar a 15
              </Button>
            </div>
          </div>
        )}
      </Field>

      <Field label="Equipos">
        <div className="grid grid-cols-2 gap-3">
          {([0, 1] as const).map((i) => (
            <input
              key={i}
              aria-label={`Nombre del equipo ${i + 1}`}
              value={names[i]}
              maxLength={MAX_NAME}
              placeholder={defaultSettings.names[i]}
              onChange={(e) => rename(i, e.target.value)}
              className="h-12 min-w-0 rounded-xl border border-veta bg-fondo px-4 font-display text-lg placeholder:text-apagado"
            />
          ))}
        </div>
      </Field>

      <Field label="Tema">
        <Segmented<Theme>
          label="Tema"
          value={settings.theme}
          onChange={(theme) => onChange({ theme })}
          options={[
            { value: "noche", label: "Noche" },
            { value: "papel", label: "Papel" },
            { value: "sistema", label: "Sistema" },
          ]}
        />
      </Field>

      <Field label="Anotación">
        <Segmented<Style>
          label="Estilo de anotación"
          value={settings.style}
          onChange={(style) => onChange({ style })}
          options={[
            { value: "fosforos", label: "Fósforos" },
            { value: "palitos", label: "Palitos" },
            { value: "numero", label: "Número" },
          ]}
        />
      </Field>

      <Field label="Durante el partido">
        <div className="flex flex-col">
          <Switch
            label="Pantalla siempre encendida"
            checked={settings.awake}
            onChange={(awake) => onChange({ awake })}
          />
          <Switch
            label="Vibrar al anotar"
            hint="En iPhone no hay vibración"
            checked={settings.vibrate}
            onChange={(vibrate) => onChange({ vibrate })}
          />
          <Switch
            label="Sonido al anotar"
            checked={settings.sound}
            onChange={(sound) => onChange({ sound })}
          />
        </div>
      </Field>

      <Field label="App">
        <InstallButton />
      </Field>
    </div>
  );
}
