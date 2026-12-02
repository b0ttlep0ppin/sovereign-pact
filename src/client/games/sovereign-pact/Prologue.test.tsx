import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { createRng } from "@vibepulse/shared";
import { sovereignPact as g, Testing } from "@vibepulse/shared/games/sovereign-pact";
import SovereignPact from "./index";
import Prologue, { PROLOGUE } from "./Prologue";

// First in the file: the prologue plays once per page, and the tests below play it.
describe("the prologue on a table without the standalone menu (Josh 2026-12-02)", () => {
  it("plays as the campaign opens on founding, once", () => {
    const view = g.view(g.setup(Testing.seats(2), createRng(3), undefined, undefined), "p1");
    const game = () => <SovereignPact me="p1" players={[]} isMyTurn={true} sendMove={vi.fn()} lastError={null} view={view} />;
    const first = render(game());
    expect(screen.getByRole("dialog", { name: "The Sovereign Pact" })).toBeTruthy();
    expect(screen.queryByText("Found your House")).toBeNull();
    // The turn announcer stays on the page under it.
    expect(screen.getByRole("status").textContent).toMatch(/^Your turn/);
    fireEvent.click(screen.getByRole("button", { name: "Skip" }));
    expect(screen.getByText("Found your House")).toBeTruthy();
    first.unmount();
    render(game());
    expect(screen.queryByRole("dialog", { name: "The Sovereign Pact" })).toBeNull();
  });
});

describe("the prologue (§1)", () => {
  it("tells the story line by line; a click shows it all, and the button enters the city", () => {
    const onDone = vi.fn();
    render(<Prologue onDone={onDone} />);
    expect(document.querySelectorAll(".sp-prologue p.is-shown").length).toBe(1);
    fireEvent.click(screen.getByRole("dialog"));
    expect(document.querySelectorAll(".sp-prologue p.is-shown").length).toBe(PROLOGUE.length);
    fireEvent.click(screen.getByRole("button", { name: "Enter the city" }));
    expect(onDone).toHaveBeenCalled();
  });

  it("can be skipped at once", () => {
    const onDone = vi.fn();
    render(<Prologue onDone={onDone} />);
    fireEvent.click(screen.getByRole("button", { name: "Skip" }));
    expect(onDone).toHaveBeenCalled();
  });
});
