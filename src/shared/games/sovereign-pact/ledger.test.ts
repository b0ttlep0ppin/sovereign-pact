// The Reckoning's forecast beside each resource (Josh 2026-12-04: "Gold 42 (+8) ... a detailed breakdown of the
// sources when hovering"): its lines must add up to what the Reckoning really does.
import { describe, expect, it } from "vitest";
import { ledger, netOf } from "./ledger.ts";
import type { SovState } from "./state.ts";
import { calm, campaign } from "./testing.ts";
import { TUNING } from "./tuning.ts";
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
    b!.buildings = { vault: 2, quarry: 3, gold_mine: 2 };
    b!.gold = 200;
    c!.debt = 40;
    c!.gold = 5;
    s.commons.built = { great_market: 1, granary: 1 };
    s.commons.hosts = { granary: 0, great_market: 2 };
    check(s);
    const lines = ledger(s, 0);
    expect(lines.grain!.map((l) => l.why)).toEqual(expect.arrayContaining([expect.stringMatching(/^Farm, level 2/), "The Commons' tithe", "Hosting the Granary"]));
    expect(ledger(s, 1).gold!.some((l) => l.why === "Vault interest")).toBe(true);
    // The Vault's own Gold (Josh 2026-12-06), tithed like any income.
    expect(ledger(s, 1).gold!.find((l) => l.why === "Vault, level 2")?.n).toBe(TUNING.town.vaultGold[1]);
    // The Gold Mine (Josh 2026-12-06): its Gold, tithed like any income.
    expect(ledger(s, 1).gold!.find((l) => l.why.startsWith("Gold Mine, level 2"))?.n).toBeGreaterThanOrEqual(14);
    expect(ledger(s, 2).gold!.some((l) => l.why === "Paying down Debt")).toBe(true);
  });

  it("gives a House its Wards' yearly yields, each trait once and never one it has itself (Josh 2026-12-05)", () => {
    const s = calm(campaign(3, 6));
    const [a, b, c] = s.houses;
    b!.traits = ["deep_delvers", "forge_born"];
    c!.traits = ["deep_delvers", "stonecutters"];
    a!.traits = ["stonecutters"];
    // Two Wards from House 1 and one from House 2 live with House 0.
    const ward = (from: number) => {
      const p = s.people.find((x) => x.host === from && x.house === from && x.status === "scion")!;
      p.host = 0;
      return p;
    };
    ward(1);
    ward(1);
    ward(2);
    const lines = ledger(s, 0);
    expect(lines.iron!.filter((l) => l.why.startsWith("Your Wards'")).map((l) => [l.why, l.n])).toEqual([
      ["Your Wards' Deep Delvers", 4],
      ["Your Wards' Forge-Born", 4],
    ]);
    expect((lines.stone ?? []).some((l) => l.why.startsWith("Your Wards'"))).toBe(false);
    check(s);
  });

  it("counts a House's traits and Seat as they move its income and upkeep", () => {
    for (const seed of [11, 12, 13, 14, 15]) check(campaign(4, seed));
  });
});
