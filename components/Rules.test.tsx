// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { Rules } from "./Rules";

// jsdom has no layout: a ResizeObserver that reports at once, fixed sizes, no scrolling.
beforeAll(() => {
  Element.prototype.scrollTo = () => {};
  globalThis.ResizeObserver = class {
    constructor(private cb: ResizeObserverCallback) {}
    observe() {
      this.cb([], this as unknown as ResizeObserver);
    }
    disconnect() {}
    unobserve() {}
  };
  Object.defineProperties(HTMLElement.prototype, {
    offsetWidth: { configurable: true, get: () => 60 },
    offsetHeight: { configurable: true, get: () => 300 },
  });
});

const pill = (c: HTMLElement) => c.querySelector<HTMLElement>(".tab-pill");

describe("Rules", () => {
  afterEach(cleanup);

  it("should show the Básico tab under the pill when it opens", () => {
    const { container } = render(<Rules />);
    expect(
      screen.getByRole("tab", { name: "Básico", selected: true }),
    ).toBeTruthy();
    expect(screen.getByRole("tabpanel").textContent).toContain("baraja");
    expect(pill(container)?.style.width).toBe("60px");
  });

  it("should show the chosen tab's content when a tab is clicked", () => {
    render(<Rules />);
    fireEvent.click(screen.getByRole("tab", { name: "Envido" }));
    expect(
      screen.getByRole("tab", { name: "Envido", selected: true }),
    ).toBeTruthy();
    expect(screen.getByRole("tabpanel").textContent).toContain("Real envido");
  });

  it("should select and focus the same tab when moving with the arrow keys", () => {
    render(<Rules />);
    fireEvent.click(screen.getByRole("tab", { name: "Truco" }));
    fireEvent.keyDown(screen.getByRole("tab", { name: "Truco" }), {
      key: "ArrowLeft",
    });
    const envido = screen.getByRole("tab", { name: "Envido", selected: true });
    expect(document.activeElement).toBe(envido);
    fireEvent.keyDown(envido, { key: "ArrowRight" });
    expect(document.activeElement).toBe(
      screen.getByRole("tab", { name: "Truco", selected: true }),
    );
  });

  it("should hold the panel's measured height so the sheet can ease to it", () => {
    render(<Rules />);
    const wrapper = screen.getByRole("tabpanel").parentElement?.parentElement;
    expect(wrapper?.style.height).toBe("300px");
  });
});
