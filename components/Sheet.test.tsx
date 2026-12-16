// @vitest-environment jsdom
import { act, cleanup, render } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { Sheet } from "./ui";

// jsdom has no modal dialogs.
beforeAll(() => {
  HTMLDialogElement.prototype.showModal = function (this: HTMLDialogElement) {
    this.open = true;
  };
  HTMLDialogElement.prototype.close = function (this: HTMLDialogElement) {
    this.open = false;
  };
});

const sheet = (open: boolean) => (
  <Sheet open={open} onClose={() => {}} title="Ajustes">
    Contenido
  </Sheet>
);

describe("Sheet", () => {
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it("should open as a modal when shown", () => {
    const { container } = render(sheet(true));
    expect(container.querySelector("dialog")?.open).toBe(true);
  });

  it("should stay on the page while it slides down, then go", () => {
    vi.useFakeTimers();
    const { container, rerender } = render(sheet(true));
    rerender(sheet(false));
    const dialog = container.querySelector("dialog");
    expect(dialog?.open).toBe(false);
    expect(dialog?.textContent).toContain("Contenido");
    act(() => {
      vi.advanceTimersByTime(300);
    });
    expect(container.querySelector("dialog")).toBeNull();
  });

  it("should stay open when shown again while sliding down", () => {
    vi.useFakeTimers();
    const { container, rerender } = render(sheet(true));
    rerender(sheet(false));
    rerender(sheet(true));
    act(() => {
      vi.advanceTimersByTime(300);
    });
    expect(container.querySelector("dialog")?.open).toBe(true);
  });
});
