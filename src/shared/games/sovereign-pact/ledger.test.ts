// The Reckoning's forecast beside each resource (Josh 2026-12-04: "Gold 42 (+8) ... a detailed breakdown of the
// sources when hovering"): its lines must add up to what the Reckoning really does.
import { describe, expect, it } from "vitest";
import { ledger, netOf } from "./ledger.ts";
import type { SovState } from "./state.ts";
import { calm, campaign } from "./testing.ts";
import { clone, reckoning } from "./year.ts";

const KEYS = ["gold", "grain", "timber", "stone", "iron", "essence"];
function check(s: SovState) {
  const forecast = s.houses.map((_, i) => ledger(s, i));
  const before = s.houses.map((h) => ({ gold: h.gold, ...h.stores }) as Record<string, number>);
  const t = clone(s);
  reckoning(t);
  t.houses.forEach((h, i) => {
    const after = { gold: h.gold, ...h.stores } as Record<string, number>;
    for (const k of KEYS) expect(netOf(forecast[i]![k], before[i]![k] ?? 0), `House ${i} ${k}`).toBe((after[k] ?? 0) - (before[i]![k] ?? 0));
  });
}

describe("the Reckoning's forecast", () => {
  it("adds up to what the Reckoning gives and takes, for one to four Houses as dealt", () => {
    for (const n of [1, 2, 3, 4]) check(campaign(n, n + 3));
  });

  it("counts producers and their workers, the Shrine, the Vault, the Great Market, a hosted project and Debt", () => {
    const s = calm(campaign(3, 5));
    const [a, b, c] = s.houses;
    a!.buildings = { farm: 2, lumber_camp: 1, shrine: 1 };
    b!.buildings = { vault: 2, quarry: 3 };
    b!.gold = 200;
    c!.debt = 40;
    c!.gold = 5;
    s.commons.built = { great_market: 1, granary: 1 };
    s.commons.hosts = { granary: 0, great_market: 2 };
    check(s);
    const lines = ledger(s, 0);
    expect(lines.grain!.map((l) => l.why)).toEqual(expect.arrayContaining([expect.stringMatching(/^Farm, level 2/), "The Commons' tithe", "Hosting the Granary"]));
    expect(ledger(s, 1).gold!.some((l) => l.why === "Vault interest")).toBe(true);
    expect(ledger(s, 2).gold!.some((l) => l.why === "Paying down Debt")).toBe(true);
  });

  it("counts a House's traits and Seat as they move its income and upkeep", () => {
    for (const seed of [11, 12, 13, 14, 15]) check(campaign(4, seed));
  });
});
