// @vitest-environment jsdom
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { Rules } from "./Rules";

// jsdom has no layout. The observer reports on observe and on `resizeAll()`; an element's
// height is its text length, so a tab with more text is taller.
const observers: (() => void)[] = [];
const resizeAll = () => act(() => observers.forEach((report) => report()));
const scrollTo = vi.fn();

beforeAll(() => {
  globalThis.ResizeObserver = class {
    constructor(private cb: ResizeObserverCallback) {}
    observe() {
      const report = () => this.cb([], this as unknown as ResizeObserver);
      observers.push(report);
      report();
    }
    disconnect() {}
    unobserve() {}
  };
  Element.prototype.scrollTo = scrollTo;
  Object.defineProperties(HTMLElement.prototype, {
    offsetWidth: { configurable: true, get: () => 60 },
    offsetHeight: {
      configurable: true,
      get(this: HTMLElement) {
        return this.textContent.length;
      },
    },
  });
});

const pill = (c: HTMLElement) => c.querySelector<HTMLElement>(".tab-pill");
const heldHeight = () =>
  screen.getByRole("tabpanel").parentElement?.parentElement?.style.height;

describe("Rules", () => {
  afterEach(() => {
    cleanup();
    observers.length = 0;
    scrollTo.mockClear();
  });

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

  it("should follow the new tab's height when the tab changes", () => {
    render(<Rules />);
    const basico = heldHeight();
    fireEvent.click(screen.getByRole("tab", { name: "Señas" }));
    resizeAll();
    const senas = heldHeight();
    expect(basico).toMatch(/^\d+px$/);
    expect(senas).toMatch(/^\d+px$/);
    expect(senas).not.toBe(basico);
  });

  it("should scroll the sheet to the top and the row to the tab when a tab is picked", () => {
    const { container } = render(
      <div data-sheet-scroll>
        <Rules />
      </div>,
    );
    scrollTo.mockClear();
    fireEvent.click(screen.getByRole("tab", { name: "Flor" }));
    resizeAll();
    const calls = scrollTo.mock.calls.map((args, i) => ({
      on: scrollTo.mock.contexts[i] as Element,
      to: args[0] as ScrollToOptions,
    }));
    expect(calls).toContainEqual({
      on: container.firstChild,
      to: { top: 0, behavior: "smooth" },
    });
    expect(
      calls.some(
        (c) =>
          c.on === screen.getByRole("tablist") && typeof c.to.left === "number",
      ),
    ).toBe(true);
  });
});
