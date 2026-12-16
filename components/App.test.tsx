// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { App } from "./App";

// jsdom has no modal dialogs and no media queries.
window.matchMedia = (query: string) =>
  ({ matches: false, media: query }) as MediaQueryList;
HTMLDialogElement.prototype.showModal = function (this: HTMLDialogElement) {
  this.open = true;
};
HTMLDialogElement.prototype.close = function (this: HTMLDialogElement) {
  this.open = false;
  this.dispatchEvent(new Event("close"));
};

const column = (team: string) =>
  screen.getByRole("button", { name: new RegExp(`${team} tiene \\d+\\.$`) });
const add = (team: string) => fireEvent.click(column(team));
const scoreOf = (team: string) =>
  Number(
    column(team)
      .getAttribute("aria-label")
      ?.match(/tiene (\d+)/)?.[1],
  );
const seed = (saved: object) =>
  localStorage.setItem("anotador:v1", JSON.stringify(saved));
const openSettings = () =>
  fireEvent.click(screen.getByRole("button", { name: "Ajustes" }));

describe("App", () => {
  beforeEach(() => localStorage.clear());
  afterEach(cleanup);

  it("should add a point when a column is tapped and take it back when − is tapped", () => {
    render(<App />);
    add("Nos");
    add("Nos");
    add("Ellos");
    fireEvent.click(
      screen.getByRole("button", { name: "Restar un punto a Nos" }),
    );
    expect(scoreOf("Nos")).toBe(1);
    expect(scoreOf("Ellos")).toBe(1);
  });

  it("should keep the score when the app is reloaded", () => {
    render(<App />);
    add("Ellos");
    cleanup();
    render(<App />);
    expect(scoreOf("Ellos")).toBe(1);
  });

  it("should announce the winner and stop adding when a team reaches the target", () => {
    seed({ settings: { target: 15 }, scores: [14, 3] });
    render(<App />);
    add("Nos");
    expect(screen.getByRole("dialog", { name: "Ganó Nos" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Cerrar" }));
    add("Ellos");
    expect(scoreOf("Ellos")).toBe(3);
  });

  it("should show the result again when a finished game is reloaded and a column is tapped", () => {
    seed({ settings: { target: 15 }, scores: [15, 6] });
    render(<App />);
    add("Ellos");
    expect(screen.getByRole("dialog", { name: "Ganó Nos" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Revancha" }));
    expect(scoreOf("Nos")).toBe(0);
  });

  it("should clear the score only when Nuevo partido is confirmed", () => {
    render(<App />);
    add("Nos");
    fireEvent.click(screen.getByRole("button", { name: "Nuevo partido" }));
    fireEvent.click(screen.getByRole("button", { name: "Seguir jugando" }));
    expect(scoreOf("Nos")).toBe(1);
    fireEvent.click(screen.getByRole("button", { name: "Nuevo partido" }));
    fireEvent.click(screen.getByRole("button", { name: "Empezar de cero" }));
    expect(scoreOf("Nos")).toBe(0);
  });

  it("should switch to 15 at once when no score is past 15", () => {
    seed({ settings: { target: 30 }, scores: [12, 9] });
    render(<App />);
    openSettings();
    fireEvent.click(screen.getByRole("radio", { name: "A 15" }));
    expect(screen.queryByRole("alert")).toBeNull();
    expect(screen.getByText("a 15")).toBeTruthy();
    expect(scoreOf("Nos")).toBe(12);
  });

  it("should keep playing to 30 when the cut warning is declined", () => {
    seed({ settings: { target: 30 }, scores: [22, 9] });
    render(<App />);
    openSettings();
    fireEvent.click(screen.getByRole("radio", { name: "A 15" }));
    expect(screen.getByRole("alert").textContent).toContain("Nos tiene 22");
    fireEvent.click(screen.getByRole("button", { name: "Seguir a 30" }));
    expect(screen.queryByRole("alert")).toBeNull();
    expect(screen.getByText("a 30")).toBeTruthy();
    expect(scoreOf("Nos")).toBe(22);
  });

  it("should switch to 15 at once when a score is exactly 15", () => {
    seed({ settings: { target: 30 }, scores: [15, 4] });
    render(<App />);
    openSettings();
    fireEvent.click(screen.getByRole("radio", { name: "A 15" }));
    expect(screen.queryByRole("alert")).toBeNull();
    expect(screen.getByText("a 15")).toBeTruthy();
  });

  it("should name both teams when both scores are past 15", () => {
    seed({ settings: { target: 30 }, scores: [22, 18] });
    render(<App />);
    openSettings();
    fireEvent.click(screen.getByRole("radio", { name: "A 15" }));
    expect(screen.getByRole("alert").textContent).toContain(
      "Nos tiene 22 y Ellos tiene 18. Si pasás a 15, quedan en 15",
    );
  });

  it("should cut the scores to 15 when the cut warning is accepted", () => {
    seed({ settings: { target: 30 }, scores: [22, 9] });
    render(<App />);
    openSettings();
    fireEvent.click(screen.getByRole("radio", { name: "A 15" }));
    fireEvent.click(screen.getByRole("button", { name: "Pasar a 15" }));
    expect(scoreOf("Nos")).toBe(15);
    expect(scoreOf("Ellos")).toBe(9);
    expect(screen.getByText("a 15")).toBeTruthy();
  });

  it("should use the typed team name and fall back to the default when it is blank", () => {
    render(<App />);
    openSettings();
    const first = screen.getByRole("textbox", { name: "Nombre del equipo 1" });
    fireEvent.change(first, { target: { value: "Los pibes" } });
    expect(scoreOf("Los pibes")).toBe(0);
    fireEvent.change(first, { target: { value: "  " } });
    expect(scoreOf("Nos")).toBe(0);
  });

  it("should apply the chosen theme to the page when a theme is picked", () => {
    render(<App />);
    openSettings();
    fireEvent.click(screen.getByRole("radio", { name: "Papel" }));
    expect(document.documentElement.dataset.theme).toBe("papel");
  });
});
