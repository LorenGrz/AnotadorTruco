import type { Scores, Target } from "./score";

export type Theme = "noche" | "papel" | "sistema";
export type Style = "fosforos" | "palitos" | "numero";

export type Settings = {
  target: Target;
  names: [string, string];
  theme: Theme;
  style: Style;
  awake: boolean;
  vibrate: boolean;
  sound: boolean;
};

export type Saved = { settings: Settings; scores: Scores };

export const MAX_NAME = 16;
const KEY = "anotador:v1";
const THEMES: readonly Theme[] = ["noche", "papel", "sistema"];
const STYLES: readonly Style[] = ["fosforos", "palitos", "numero"];

export const defaultSettings: Settings = {
  target: 30,
  names: ["Nos", "Ellos"],
  theme: "noche",
  style: "fosforos",
  awake: true,
  vibrate: false,
  sound: false,
};

const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null;

const bool = (v: unknown, d: boolean) => (typeof v === "boolean" ? v : d);

function name(v: unknown, d: string): string {
  const s = typeof v === "string" ? v.trim().slice(0, MAX_NAME) : "";
  return s || d;
}

/** Narrows whatever is in storage to valid data; anything unknown falls back to the default. */
export function parseSaved(raw: unknown): Saved {
  const r = isRecord(raw) ? raw : {};
  const s = isRecord(r.settings) ? r.settings : {};
  const d = defaultSettings;
  const names = Array.isArray(s.names) ? s.names : [];
  const target: Target = s.target === 15 ? 15 : s.target === 30 ? 30 : d.target;
  const sc = Array.isArray(r.scores) ? r.scores : [];
  const point = (v: unknown) =>
    Number.isInteger(v) ? Math.min(target, Math.max(0, v as number)) : 0;
  return {
    settings: {
      target,
      names: [name(names[0], d.names[0]), name(names[1], d.names[1])],
      theme: THEMES.find((t) => t === s.theme) ?? d.theme,
      style: STYLES.find((t) => t === s.style) ?? d.style,
      awake: bool(s.awake, d.awake),
      vibrate: bool(s.vibrate, d.vibrate),
      sound: bool(s.sound, d.sound),
    },
    scores: [point(sc[0]), point(sc[1])],
  };
}

export function load(): Saved {
  let raw: unknown = null;
  try {
    raw = JSON.parse(localStorage.getItem(KEY) ?? "null");
  } catch {
    // corrupted storage: start fresh
  }
  return parseSaved(raw);
}

export function save(saved: Saved): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(saved));
  } catch {
    // storage full or blocked: the game just isn't kept
  }
}
