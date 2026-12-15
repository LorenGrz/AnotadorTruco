// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { App } from "./App";

// jsdom has no modal dialogs.
HTMLDialogElement.prototype.showModal = function (this: HTMLDialogElement) {
  this.open = true;
};

const add = (team: string) =>
  fireEvent.click(
    screen.getByRole("button", {
      name: new RegExp(`^Sumar un punto a ${team}`),
    }),
  );

describe("App", () => {
  beforeEach(() => localStorage.clear());
  afterEach(cleanup);

  it("should add a point when the column is tapped and take it back with −", () => {
    render(<App />);
    add("Nos");
    add("Nos");
    add("Ellos");
    fireEvent.click(
      screen.getByRole("button", { name: "Restar un punto a Nos" }),
    );
    expect(
      screen.getByRole("button", { name: /Nos\. Tiene 1\./ }),
    ).toBeTruthy();
    expect(
      screen.getByRole("button", { name: /Ellos\. Tiene 1\./ }),
    ).toBeTruthy();
  });

  it("should keep the score after a reload", () => {
    render(<App />);
    add("Ellos");
    cleanup();
    render(<App />);
    expect(
      screen.getByRole("button", { name: /Ellos\. Tiene 1\./ }),
    ).toBeTruthy();
  });

  it("should announce the winner at the target and stop adding", () => {
    localStorage.setItem(
      "anotador:v1",
      JSON.stringify({ settings: { target: 15 }, scores: [14, 3] }),
    );
    render(<App />);
    add("Nos");
    expect(screen.getByRole("dialog", { name: "Ganó Nos" })).toBeTruthy();
    add("Ellos");
    expect(
      screen.getByRole("button", { name: /Ellos\. Tiene 3\./ }),
    ).toBeTruthy();
  });

  it("should ask before clearing the score on Nuevo partido", () => {
    render(<App />);
    add("Nos");
    fireEvent.click(screen.getByRole("button", { name: "Nuevo partido" }));
    fireEvent.click(screen.getByRole("button", { name: "Empezar de cero" }));
    expect(
      screen.getByRole("button", { name: /Nos\. Tiene 0\./ }),
    ).toBeTruthy();
  });
});
