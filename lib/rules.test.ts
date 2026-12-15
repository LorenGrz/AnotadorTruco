import { describe, expect, it } from "vitest";
import { RULES } from "./rules";

describe("RULES", () => {
  it("should have unique tab ids and no empty tab", () => {
    expect(new Set(RULES.map((s) => s.id)).size).toBe(RULES.length);
    for (const s of RULES) expect(s.blocks.length).toBeGreaterThan(0);
  });

  it("should give every table row one cell per column", () => {
    for (const s of RULES)
      for (const b of s.blocks)
        if (b.kind === "table")
          for (const row of b.rows) expect(row).toHaveLength(b.head.length);
  });
});
