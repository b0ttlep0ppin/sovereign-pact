import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { sovereignPact as g, Testing } from "@vibepulse/shared/games/sovereign-pact";
import TownMap, { chitTip, moveFor, placeOf } from "./TownMap";
const { calm, campaign, found } = Testing;


const town = () => {
  const s = found(campaign(2, 4));
  return { s, view: g.view(s, s.players[0]!) };
};

describe("the Town Map (§15.6)", () => {
  it("shows every House's Seat, the Commons, the Gate and the walls", () => {
    const { view } = town();
    render(<TownMap view={view} sendMove={() => {}} canAssign />);
    for (const h of view.houses) expect(screen.getByLabelText(`House ${h.name}'s Seat`)).toBeTruthy();
    for (const name of ["The Commons", "The Rift Gate", "The walls"]) expect(screen.getByLabelText(name)).toBeTruthy();
  });

  it("shows a building started this Year as Pending on its House's plots, and says what each building does (Josh 2026-12-02)", () => {
    const { s } = town();
    s.houses[0]!.buildings.training_ground = 1;
    s.houses[0]!.works = ["lumber_camp"];
    render(<TownMap view={g.view(s, s.players[0]!)} sendMove={() => {}} canAssign />);
    expect(screen.getAllByTitle(/^Lumber Camp: Pending/).length).toBeGreaterThan(0);
    expect(screen.getAllByTitle(/^Training Ground, level 1: 1 Mentor seat/)[0]!.getAttribute("title")).toMatch(/Train or teach/);
  });

  it("tells a chit's stats, pools and injuries on hover (Josh 2026-12-02)", () => {
    const s = calm(campaign(2, 3));
    const i = s.people.findIndex((x) => x.host === 0 && x.status === "scion");
    s.people[i] = { ...s.people[i]!, injuries: [{ id: "head_cracked_skull", years: 2 }] };
    const v = g.view(s, "p1");
    const tip = chitTip(v, v.people.find((x) => x.id === s.people[i]!.id)!);
    expect(tip).toMatch(/Mig \d+ · Res \d+/);
    expect(tip).toMatch(/Sanity \d+/);
    expect(tip).toMatch(new RegExp(`Cracked skull \\(heals after Year ${s.year + 1}\\)`));
  });

  it("leaves recruits off the map: they work on their own (8ae)", () => {
    const { view } = town();
    render(<TownMap view={view} sendMove={() => {}} canAssign />);
    const recruit = view.people.find((p) => p.host === view.me && p.status === "recruit" && view.people.filter((q) => q.name === p.name).length === 1);
    if (recruit) expect(screen.queryAllByTitle(new RegExp(`^${recruit.name}`))).toHaveLength(0);
    expect(document.querySelectorAll(".sp-chit").length).toBe(view.people.filter((p) => p.host === view.me && p.status !== "lost" && p.status !== "recruit").length);
  });

  it("assigns a picked chit to the place picked next", () => {
    const { view } = town();
    const sendMove = vi.fn();
    render(<TownMap view={view} sendMove={sendMove} canAssign />);
    // A Scion whose name nobody else shares, so its chit is the only one with that title.
    const mine = view.people.find((p) => p.host === view.me && p.status === "scion" && view.people.filter((q) => q.name === p.name).length === 1)!;
    fireEvent.click(screen.getAllByTitle(new RegExp(`^${mine.name}`))[0]!);
    fireEvent.click(screen.getByLabelText("The walls"));
    expect(sendMove).toHaveBeenCalledWith({ type: "assign", person: mine.id, to: "guard" });
  });

  it("sets a Scion to clear the House's own trees into a plot, and counts its plots (Josh 2026-12-06)", () => {
    const { s } = town();
    s.houses[0]!.seat = "chateau";
    s.houses[1]!.seat = "chateau";
    const view = g.view(s, s.players[0]!);
    const sendMove = vi.fn();
    render(<TownMap view={view} sendMove={sendMove} canAssign />);
    const seat = screen.getByLabelText(`House ${view.houses[0]!.name}'s Seat`);
    expect(seat.textContent).toMatch(/of 8 plots/);
    // Only the viewer's own district offers its scenery.
    expect(screen.getAllByLabelText("Trees to clear").every((x) => seat.contains(x))).toBe(true);
    const mine = view.people.find((p) => p.host === view.me && p.status === "scion" && view.people.filter((q) => q.name === p.name).length === 1)!;
    fireEvent.click(screen.getAllByTitle(new RegExp(`^${mine.name}`))[0]!);
    fireEvent.click(screen.getAllByLabelText("Trees to clear")[0]!);
    expect(sendMove).toHaveBeenCalledWith({ type: "assign", person: mine.id, to: "clear", at: "0" });
    expect(placeOf({ to: "clear", at: "0" })).toEqual({ kind: "clear", cell: 0 });
  });

  it("reads each building as the assignment it holds, and places chits back by it", () => {
    const { view } = town();
    const p = view.people.find((x) => x.host === view.me)!;
    expect(moveFor(view, p, { kind: "building", id: "farm" })).toEqual({ type: "assign", person: p.id, to: "work", at: "farm" });
    expect(moveFor(view, p, { kind: "building", id: "scriptorium" })).toMatchObject({ to: "study" });
    expect(moveFor(view, p, { kind: "building", id: "vault" })).toBe(null);
    expect(moveFor(view, p, { kind: "sortie" })).toMatchObject({ to: "sortie", at: expect.any(String) });
    expect(placeOf({ to: "work", at: "farm" })).toEqual({ kind: "building", id: "farm" });
    expect(placeOf({ to: "study" })).toEqual({ kind: "building", id: "scriptorium" });
    expect(placeOf(undefined)).toEqual({ kind: "idle" });
    expect(placeOf({ to: "rest" })).toEqual({ kind: "rest" });
  });
});
