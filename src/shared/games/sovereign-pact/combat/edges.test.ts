// Josh 2026-12-02: affinity helps strike in its element, ailments scale with the user's stat, spears counter.
import { describe, expect, it } from "vitest";
import { ATTACK } from "./battle.ts";
import { scionCombatant } from "./build.ts";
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

describe("spears", () => {
  it("counter more and hit less surely than swords", () => {
    const spear = weaponOf({ id: 1, base: "spear", tier: 1, ilvl: 1, props: [] } as never);
    const sword = weaponOf({ id: 2, base: "sword", tier: 1, ilvl: 1, props: [] } as never);
    expect(spear.counter).toBe(10);
    expect(spear.acc).toBeLessThan(sword.acc);
    const p = promote(rollRecruit(createRng(1), 1, 0), "knight");
    const bare = scionCombatant(p, { id: 1, col: 0, row: 0, weapon: sword }).counter;
    expect(scionCombatant(p, { id: 1, col: 0, row: 0, weapon: spear }).counter).toBe(bare + 10);
  });
});
