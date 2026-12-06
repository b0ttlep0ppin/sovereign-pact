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
    expect(blooded.got[0]!.maxHp).toBe(Math.round(plain.got[0]!.maxHp * 1.15));
    const e = blooded.b.events.find((x) => x.t === "summon")!;
    expect(e).toMatchObject({ boost: { hpPct: 15, extra: 1 } });
    expect(plain.b.events.find((x) => x.t === "summon")).not.toHaveProperty("boost");
  });
});
