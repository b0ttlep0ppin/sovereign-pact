import { describe, expect, it } from "vitest";
import { createRng } from "../../rng.ts";
import { SEAT_BY_ID } from "./content.ts";
import { sovereignPact, type SovState } from "./index.ts";
import { answerOwed, ashore, calm, campaign, playOut, sealYear, seats } from "./testing.ts";
import { TUNING } from "./tuning.ts";

const g = sovereignPact;
/** Every House answers its town events and votes, so it may seal (Josh 2026-11-03). */
const answered = (s: SovState): SovState => s.houses.reduce((x, _, i) => answerOwed(x, i), s);

const move = (s: SovState, player: string, m: Parameters<typeof g.applyMove>[2]): SovState => {
  const r = g.applyMove(s, player, m);
  if (!r.ok) throw new Error(r.error);
  return r.state;
};

describe("setup", () => {
  it.each([1, 2, 3, 4])("seats %i Houses with the §6.2 starting Scions and recruits", (H) => {
    const s = campaign(H);
    expect(s.houses).toHaveLength(H);
    for (let i = 0; i < H; i++) {
      const mine = s.people.filter((p) => p.host === i);
      expect(mine.filter((p) => p.status === "scion")).toHaveLength(TUNING.houses.startScions[H - 1]!);
      // The Seat may bring one more (DECISIONS 8ah).
      expect(mine.filter((p) => p.status === "recruit")).toHaveLength(TUNING.houses.startRecruits[H - 1]! + (SEAT_BY_ID.get(s.houses[i]!.seat)?.start?.recruits ?? 0));
    }
    expect(new Set(s.houses.map((h) => h.colors[0])).size).toBe(H);
    expect(new Set(s.houses.map((h) => h.name)).size).toBe(H);
    expect(s.year).toBe(1);
    expect(s.phase).toBe("settlement");
  });

  it("is the same campaign from the same seed, and a different one from another", () => {
    expect(campaign(3, 42)).toEqual(campaign(3, 42));
    expect(campaign(3, 42)).not.toEqual(campaign(3, 43));
  });

  it("reads the table options", () => {
    const s = campaign(2, 1, { display: "flavor", length: "short" });
    expect(s.opts).toEqual({ display: "flavor", length: "short", battles: "gambits" });
    expect(sovereignPact.setup(seats(2), createRng(1), undefined, undefined).opts.battles).toBe("hand");
    expect(s.timeline.map((t) => t.year)).toEqual(TUNING.campaign.mandatoryYears.short);
  });

  it("puts the mandatory arc on the timeline", () => {
    expect(campaign(1).timeline.map((t) => t.year)).toEqual([5, 10, 15, 20]);
  });
});

describe("the Settlement Phase", () => {
  it("waits for every House to seal, then runs the Year and opens the next", () => {
    let s = answered(campaign(3));
    expect(g.activePlayers(s)).toEqual(seats(3));
    s = move(s, "p2", { type: "seal" });
    expect(g.activePlayers(s)).toEqual(["p1", "p3"]);
    expect(g.passiveMoves!(s, "p2")).toEqual(["unseal"]);
    s = move(s, "p2", { type: "unseal" });
    expect(g.activePlayers(s)).toEqual(seats(3));
    for (const p of seats(3)) s = move(s, p, { type: "seal" });
    expect(s.phase).toBe("expedition");
    s = sealYear(s);
    expect(s.year).toBe(2);
    expect(s.phase).toBe("settlement");
    expect(s.doom).toBe(TUNING.tracks.doomStart + TUNING.tracks.doomPerYear);
    expect(s.houses.every((h) => !h.sealed)).toBe(true);
  });

  it("refuses moves out of turn, from strangers, and malformed ones, without throwing", () => {
    const s = answered(campaign(2));
    expect(g.applyMove(s, "stranger", { type: "seal" }).ok).toBe(false);
    expect(g.applyMove(s, "p1", { type: "unseal" }).ok).toBe(false);
    expect(g.applyMove(s, "p1", { type: "nonsense" } as never).ok).toBe(false);
    expect(g.applyMove(s, "p1", null as never).ok).toBe(false);
    const sealed = move(s, "p1", { type: "seal" });
    expect(g.applyMove(sealed, "p1", { type: "seal" }).ok).toBe(false);
  });

  it("never changes the state it is given", () => {
    const s = answered(campaign(2));
    const before = JSON.stringify(s);
    move(move(s, "p1", { type: "seal" }), "p2", { type: "seal" });
    expect(JSON.stringify(s)).toBe(before);
  });

  it("starts the Commons with a little of everything for the early events (Josh 2026-12-02)", () => {
    const s = campaign(2);
    expect(s.commons.gold).toBe(TUNING.commons.startGold);
    expect(s.commons.stores).toEqual(TUNING.commons.startStores);
  });

  it("pays income into the Treasury and the tithe into the Commons", () => {
    let s = calm(campaign(4));
    const gold = s.houses.map((h) => h.gold);
    const commons = s.commons.gold;
    for (const p of seats(4)) s = move(s, p, { type: "seal" });
    expect(s.commons.gold).toBe(commons + 4 * Math.round(TUNING.economy.income.gold * TUNING.economy.tithe));
    // Income less tithe less upkeep for two Scions.
    expect(s.houses[0]!.gold).toBe(gold[0]! + 30 - 3 - 2 * TUNING.economy.upkeep.scionGold);
  });
});

describe("a whole campaign with bots", () => {
  it.each([1, 2, 3, 4])("runs %i Houses to an end: a Sovereign after Year 20, or a loss together", (H) => {
    const end = playOut(campaign(H, 7));
    const res = g.result(end)!;
    expect(res.kind).toBe("win");
    if (res.kind !== "win") return;
    expect(g.activePlayers(end)).toEqual([]);
    if (!end.outcome!.won) {
      // Crises can break the settlement before Year 20, or the final expedition can fail (§3.3).
      expect(res.winners).toEqual([]);
      expect(end.accord <= 0 || end.doom >= 100 || end.year === 20).toBe(true);
      return;
    }
    expect(end.year).toBe(20);
    expect(res.winners).toEqual(seats(H));
    expect(Object.values(res.seats!).some((seat) => seat.placement === 1)).toBe(true);
    expect(g.describeResult!(end)).toMatch(/throne/);
    expect(g.activePlayers(end)).toEqual([]);
  });

  it("loses together when Doom reaches 100", () => {
    const s = campaign(2);
    s.doom = 99;
    const end = playOut(s);
    expect(end.year).toBe(1);
    expect(g.result(end)).toEqual({ kind: "win", winners: [] });
    expect(g.describeResult!(end)).toMatch(/overwhelmed/);
  });

  it("plays the Short campaign in 10 Years", () => {
    // With the Gate shut the bots' settlement endures; with it open, expeditions can end it sooner.
    const end = playOut(ashore(campaign(2, 1, { length: "short" })));
    expect([end.year, end.outcome?.won]).toEqual([10, true]);
    expect(playOut(campaign(2, 1, { length: "short" })).year).toBeLessThanOrEqual(10);
  });
});
