// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Tally } from "./Tally";

const marks = (c: HTMLElement) => c.querySelectorAll("line, path").length;

describe("Tally", () => {
  afterEach(cleanup);

  it("should draw one match per point when the style is fosforos", () => {
    const { container } = render(
      <Tally points={7} target={30} style="fosforos" />,
    );
    expect(marks(container)).toBe(7);
  });

  it("should draw one stroke per point when the style is palitos", () => {
    const { container } = render(
      <Tally points={12} target={15} style="palitos" />,
    );
    expect(marks(container)).toBe(12);
  });

  it("should show the number and whether it is in buenas when the style is numero", () => {
    render(<Tally points={18} target={30} style="numero" />);
    expect(screen.getByText("18")).toBeTruthy();
    expect(screen.getByText("buenas")).toBeTruthy();
  });

  it("should draw the buenas line when playing to 30 and not when playing to 15", () => {
    render(<Tally points={3} target={30} style="fosforos" />);
    expect(screen.getByText("buenas")).toBeTruthy();
    cleanup();
    render(<Tally points={3} target={15} style="fosforos" />);
    expect(screen.queryByText("buenas")).toBeNull();
  });
});
