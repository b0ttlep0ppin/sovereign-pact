// Seeing to the end of the road (Josh 2026-12-06: "scout the boss of a particular expedition and maybe some stuff he
// likes to use so you can prep better"; he chose the Rift Observatory for it).
import { describe, expect, it } from "vitest";
import { chosenCard, openGate } from "./gate.ts";
import { sovereignPact as g } from "./index.ts";
import { bossOfCard, scoutReport } from "./scout.ts";
import { campaign } from "./testing.ts";

describe("the Rift Observatory's sight", () => {
  it("shows every House each card's boss once it stands, and nothing before", () => {
    const s = campaign(2, 4);
    openGate(s);
    expect(s.gate!.bosses).toBeUndefined();
    expect(g.view(s, "p1").gate!.scouted).toBeUndefined();
    s.commons.built.rift_observatory = 1;
    openGate(s);
    expect(s.gate!.bosses).toHaveLength(s.gate!.cards.length);
    for (const p of ["p1", "p2"]) expect(g.view(s, p).gate!.scouted!.map((r) => r?.id ?? null)).toEqual(s.gate!.bosses);
    expect(JSON.stringify(g.view(s, "p1").gate)).not.toContain("bosses");
  });

  it("fixes the boss the expedition meets to the one it showed", () => {
    const s = campaign(2, 4);
    s.commons.built.rift_observatory = 1;
    openGate(s);
    const at = s.gate!.bosses!.findIndex((b) => b !== null);
    expect(at).toBeGreaterThanOrEqual(0);
    s.gate!.votes = s.houses.map(() => at);
    const card = chosenCard(s)!;
    expect(card.boss).toBe(s.gate!.bosses![at]);
    expect(bossOfCard(s, card)).toBe(card.boss);
  });

  it("reports how a boss fights and what it fears", () => {
    const r = scoutReport("apostate_bishop")!;
    expect(r.name).toBe("The Apostate Bishop");
    expect(r.elements).toContain("Dark");
    expect(r.inflicts).toEqual(expect.arrayContaining(["silence", "marked", "hex"]));
    expect(r.weak).toEqual(["Holy"]);
    expect(r.resists).toEqual(["Dark"]);
    expect(r.immune).toEqual(["fear", "charm"]);
    expect(r.abilities).toContain("Censure");
  });
});
