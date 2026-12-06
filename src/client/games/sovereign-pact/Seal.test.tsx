import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Content, sovereignPact as g, type SovMove, Testing } from "@vibepulse/shared/games/sovereign-pact";
import SovereignPact from "./index";
const { answerOwed, campaign, found } = Testing;


describe("sealing the Year (Josh 2026-11-02)", () => {
  it("asks first when Scions have no assignment, naming them", () => {
    const s = answerOwed(found(campaign(1, 2)), 0);
    const v = g.view(s, s.players[0]!);
    const idle = v.people.filter((p) => p.host === v.me && p.status === "scion" && !v.mine?.assign[p.id]);
    expect(v.phase).toBe("settlement");
    expect(idle.length).toBeGreaterThan(0);
    const sent: SovMove[] = [];
    render(<SovereignPact me="p1" players={[]} isMyTurn sendMove={(m: SovMove) => sent.push(m)} lastError={null} view={v} />);
    fireEvent.click(screen.getByRole("button", { name: "Seal the Year" }));
    expect(sent).toEqual([]);
    expect(screen.getByRole("alertdialog").textContent).toContain(idle[0]!.name);
    fireEvent.click(screen.getByRole("button", { name: "Seal anyway" }));
    expect(sent).toEqual([{ type: "seal" }]);
  });

  it("asks first when too few Scions are left to fill the expedition's seats (Josh 2026-12-06)", () => {
    let s = answerOwed(found(campaign(1, 2)), 0);
    const scions = s.people.filter((p) => p.host === 0 && p.status === "scion");
    scions.forEach((p, i) => {
      const r = g.applyMove(s, "p1", i < 4 ? { type: "assign", person: p.id, to: "sortie", at: Content.SORTIES[0]!.id } : { type: "assign", person: p.id, to: "rest" });
      if (!r.ok) throw new Error(r.error);
      s = r.state;
    });
    const v = g.view(s, s.players[0]!);
    const share = v.mine!.seatShare!;
    expect(share.sortie).toBe(Math.min(4, scions.length));
    expect(share.able).toBeLessThan(share.seats);
    const sent: SovMove[] = [];
    render(<SovereignPact me="p1" players={[]} isMyTurn sendMove={(m: SovMove) => sent.push(m)} lastError={null} view={v} />);
    fireEvent.click(screen.getByRole("button", { name: "Seal the Year" }));
    expect(sent).toEqual([]);
    expect(screen.getByRole("alertdialog").textContent).toMatch(new RegExp(`expect ${share.seats} seats? on the expedition, but only ${share.able}`));
    expect(screen.getByRole("alertdialog").textContent).toMatch(/going on the Sortie/);
  });

  it("holds the Seal back while a town event waits on the House's choice, and says which (Josh 2026-11-03)", () => {
    const s = found(campaign(1, 2));
    // A town event waiting on this House, whatever the Year's omens dealt.
    const event = Content.TOWN_EVENTS.find((e) => !e.crisis)!;
    s.events = [{ key: event.id, id: event.id, deciders: [0], choices: [null] }];
    const v = g.view(s, s.players[0]!);
    expect(v.mine!.owed).toBeTruthy();
    render(<SovereignPact me="p1" players={[]} isMyTurn sendMove={() => undefined} lastError={null} view={v} />);
    expect((screen.getByRole("button", { name: "Seal the Year" }) as HTMLButtonElement).disabled).toBe(true);
    expect(screen.getByText(v.mine!.owed!)).toBeTruthy();
  });
});
