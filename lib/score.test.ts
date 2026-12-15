import { describe, expect, it } from "vitest";
import { boxes, bump, cutBy, halves, winner } from "./score";

describe("bump", () => {
  it("should add one point to the given team when it is below the target", () => {
    expect(bump([3, 4], 1, 1, 30)).toEqual([3, 5]);
  });

  it("should not go below zero when subtracting from zero", () => {
    expect(bump([0, 2], 0, -1, 30)).toEqual([0, 2]);
  });

  it("should stop at the target when adding past it", () => {
    expect(bump([15, 0], 0, 1, 15)).toEqual([15, 0]);
  });
});

describe("cutBy", () => {
  it("should list the teams past the target when moving to a lower target", () => {
    expect(cutBy([22, 18], 15)).toEqual([0, 1]);
    expect(cutBy([9, 18], 15)).toEqual([1]);
  });

  it("should list no team when every score is at or below the target", () => {
    expect(cutBy([15, 3], 15)).toEqual([]);
  });
});

describe("winner", () => {
  it("should be null when nobody reached the target", () => {
    expect(winner([14, 29], 30)).toBeNull();
  });

  it("should be the team when it reached the target", () => {
    expect(winner([10, 15], 15)).toBe(1);
  });
});

describe("boxes", () => {
  it("should fill boxes of five and leave the rest empty when points do not fill every box", () => {
    expect(boxes(13, 3)).toEqual([5, 5, 3]);
    expect(boxes(0, 3)).toEqual([0, 0, 0]);
  });
});

describe("halves", () => {
  it("should be one half when playing to 15", () => {
    expect(halves(7, 15)).toEqual([[5, 2, 0]]);
  });

  it("should split malas and buenas when playing to 30", () => {
    expect(halves(18, 30)).toEqual([
      [5, 5, 5],
      [3, 0, 0],
    ]);
  });
});
