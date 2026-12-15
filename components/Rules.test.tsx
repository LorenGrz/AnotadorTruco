// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { Rules } from "./Rules";

// jsdom has no layout: no ResizeObserver and no scrolling.
beforeAll(() => {
  globalThis.ResizeObserver = class {
    observe() {}
    disconnect() {}
    unobserve() {}
  };
  Element.prototype.scrollIntoView = () => {};
});

describe("Rules", () => {
  afterEach(cleanup);

  it("should show the Básico tab when it opens", () => {
    render(<Rules />);
    expect(
      screen.getByRole("tab", { name: "Básico", selected: true }),
    ).toBeTruthy();
    expect(screen.getByRole("tabpanel").textContent).toContain("baraja");
  });

  it("should slide to the chosen tab's content when a later tab is clicked", () => {
    render(<Rules />);
    fireEvent.click(screen.getByRole("tab", { name: "Envido" }));
    const panel = screen.getByRole("tabpanel");
    expect(panel.textContent).toContain("Real envido");
    expect(panel.className).toContain("slide-from-end");
  });

  it("should slide from the other side when an earlier tab is picked with the arrow keys", () => {
    render(<Rules />);
    fireEvent.click(screen.getByRole("tab", { name: "Truco" }));
    fireEvent.keyDown(screen.getByRole("tab", { name: "Truco" }), {
      key: "ArrowLeft",
    });
    expect(
      screen.getByRole("tab", { name: "Envido", selected: true }),
    ).toBeTruthy();
    expect(screen.getByRole("tabpanel").className).toContain(
      "slide-from-start",
    );
  });
});
