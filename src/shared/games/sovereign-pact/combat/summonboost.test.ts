// Beastmasters and Hive-Touched on a Scion's summons (Josh 2026-12-06: "I'm not sure beastmaster and hive-touched
// are affecting summons?"): they do, from the Scion's birth House, and the log now says so.
import { describe, expect, it } from "vitest";
import { calm, campaign } from "../testing.ts";
import { enemyCombatant, newBattle, scionCombatant } from "./build.ts";
import { summon } from "./summons.ts";

describe("a House's blood on its summons", () => {
  it("gives Beastmasters' summons 15% more HP and Hive-Touched one more body, and the log says so", () => {
    const s = calm(campaign(1, 5));
    const p = s.people.find((x) => x.status === "scion")!;
    const call = (traits: string[]) => {
      s.houses[p.house]!.traits = traits;
      const u = scionCombatant(p, { id: 1, col: 0, row: 3, house: s.houses[p.house] });
      const b = newBattle(1, [u, enemyCombatant("barrow_skeleton", { id: 10, level: 3, col: 0, row: 3 })]);
      return { b, got: summon(b, u, "bone_hound") };
    };
    const plain = call([]);
    const blooded = call(["beastmasters", "hive_touched"]);
    expect(blooded.got).toHaveLength(plain.got.length + 1);
    // +15 on top of the Sagacity share: base × (1 + (sag + 15)/100) against base × (1 + sag/100).
    const sag = plain.b.units[0]!.sagacity;
    expect(blooded.got[0]!.maxHp).toBe(Math.round((plain.got[0]!.maxHp * (100 + sag + 15)) / (100 + sag)));
    const e = blooded.b.events.find((x) => x.t === "summon")!;
    expect(e).toMatchObject({ boost: { hpPct: 15, extra: 1 } });
    expect(plain.b.events.find((x) => x.t === "summon")).not.toHaveProperty("boost");
  });

  it("gives summons 1% more HP per point of the Conjurer's Sagacity (Josh 2026-12-06)", () => {
    const s = calm(campaign(1, 5));
    const p = s.people.find((x) => x.status === "scion")!;
    const call = (sagacity: number) => {
      const u = { ...scionCombatant(p, { id: 1, col: 0, row: 3, house: s.houses[p.house] }), sagacity };
      const b = newBattle(1, [u, enemyCombatant("barrow_skeleton", { id: 10, level: 3, col: 0, row: 3 })]);
      return summon(b, u, "bone_hound")[0]!.maxHp;
    };
    expect(Math.abs(call(50) - call(0) * 1.5)).toBeLessThanOrEqual(1);
  });
});
