// Josh 2026-12-02: affinity helps strike in its element, ailments scale with the user's stat. Josh 2026-12-05: each weapon kind has its own edge.
import { describe, expect, it } from "vitest";
import { act, ATTACK } from "./battle.ts";
import { newBattle, scionCombatant } from "./build.ts";
import { affinityEdge, ailmentChance } from "./damage.ts";
import { standardParty } from "./fixtures.ts";
import { createRng } from "../../../rng.ts";
import { promote, rollRecruit } from "../generate.ts";
import { weaponOf } from "../items.ts";
import { TUNING } from "../tuning.ts";
import type { AbilityDef } from "./types.ts";

const SPELL: AbilityDef = { id: "x", name: "X", shape: "single", side: "foe", power: 1, kind: "magic", element: "dark" };

describe("elemental affinity strikes as well as wards", () => {
  it("adds damage in the element by the attacker's own affinity, never takes any away", () => {
    const [u] = standardParty(1, 3);
    u!.affinity = { fire: 50, water: -50 };
    expect(affinityEdge(u!, "fire")).toBe(Math.round(50 * TUNING.combat.affinityOffense));
    expect(affinityEdge(u!, "water")).toBe(0);
    expect(affinityEdge(u!, null)).toBe(0);
  });
});

describe("ailment chances", () => {
  it("rise with Sagacity for a spell and Guile otherwise, and a sure one stays sure", () => {
    const [u] = standardParty(1, 3);
    u!.sagacity = 20;
    u!.guile = 10;
    expect(ailmentChance(u!, SPELL, 35)).toBe(35 + Math.floor(20 * TUNING.combat.ailmentPotency));
    expect(ailmentChance(u!, ATTACK, 35)).toBe(35 + Math.floor(10 * TUNING.combat.ailmentPotency));
    expect(ailmentChance(u!, SPELL, 100)).toBe(100);
  });
});

describe("each weapon's own edge (Josh 2026-12-05)", () => {
  const w = (base: string) => weaponOf({ id: 1, base, tier: 1, ilvl: 1, props: [] } as never);

  it("swords counter, spears reach a rank further, axes crit most, knuckles build TP", () => {
    const p = promote(rollRecruit(createRng(1), 1, 0), "knight");
    const counter = (base: string) => scionCombatant(p, { id: 1, col: 0, row: 0, weapon: w(base) }).counter;
    expect(w("sword").counter).toBe(10);
    expect(w("greatsword").counter).toBe(10);
    expect(counter("sword")).toBe(counter("mace") + 10);
    expect(w("spear").counter).toBeUndefined();
    expect(w("spear").reach).toBe("reach");
    expect(w("spear").acc).toBeLessThan(w("sword").acc);
    const melee = ["sword", "greatsword", "mace", "maul", "spear", "knife", "knuckles", "claws", "staff"];
    for (const b of melee) expect(w("axe").crit, b).toBeGreaterThan(w(b).crit);
    expect(w("knuckles").tpGain).toBe(5);
    expect(w("claws").tpGain).toBe(5);
    expect(w("knife").tpGain).toBeUndefined();
  });

  it("a knife takes 10% off the CT of whatever its wielder does", () => {
    const spent = (base: string) => {
      const [u] = standardParty(1, 3);
      const foe = { ...standardParty(2, 3, 9)[0]!, side: "enemy" as const, col: 0, row: 0 };
      Object.assign(u!, { col: 0, row: 0, ct: 200, weapon: w(base) });
      const b = newBattle(1, [u!, foe]);
      b.actor = u!.id;
      act(b, createRng(1), u!, { do: "ability", ability: "attack", target: { side: "enemy", col: 0, row: 0 } });
      return 200 - u!.ct;
    };
    expect(spent("sword")).toBe(TUNING.combat.cost.action);
    expect(spent("knife")).toBe(TUNING.combat.cost.action * 0.9);
  });
});
