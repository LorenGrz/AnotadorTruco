import { describe, expect, it } from "vitest";
import { defaultSettings, parseSaved } from "./storage";

describe("parseSaved", () => {
  it("should return the defaults when storage is empty or garbage", () => {
    expect(parseSaved(null)).toEqual({
      settings: defaultSettings,
      scores: [0, 0],
    });
    expect(parseSaved("x").scores).toEqual([0, 0]);
  });

  it("should keep a valid saved game", () => {
    const saved = {
      settings: { ...defaultSettings, target: 15, names: ["Ana", "Beto"] },
      scores: [7, 12],
    };
    expect(parseSaved(saved)).toEqual(saved);
  });

  it("should clamp scores to the target and drop invalid values", () => {
    const r = parseSaved({ settings: { target: 15 }, scores: [40, -2] });
    expect(r.scores).toEqual([15, 0]);
    expect(parseSaved({ scores: [1.5, "3"] }).scores).toEqual([0, 0]);
  });

  it("should fall back to the default name when a name is blank or not text", () => {
    const r = parseSaved({ settings: { names: ["  ", 3] } });
    expect(r.settings.names).toEqual(["Nos", "Ellos"]);
  });

  it("should cut long names and ignore unknown theme or style", () => {
    const r = parseSaved({
      settings: { names: ["x".repeat(40), "B"], theme: "neon", style: "x" },
    });
    expect(r.settings.names[0]).toHaveLength(16);
    expect(r.settings.theme).toBe("noche");
    expect(r.settings.style).toBe("fosforos");
  });
});
