// Battle terrain (Josh 2026-12-06, DECISIONS 12b).
import { describe, expect, it } from "vitest";
import { createRng } from "../../../rng.ts";
import { TERRAIN_BY_ID } from "../content.ts";
import { TUNING } from "../tuning.ts";
import { abilityOf, move, resolve } from "./battle.ts";
import { bossBattle } from "./bosses.ts";
import { enemyCombatant, newBattle } from "./build.ts";
import { step } from "./clock.ts";
import { hitChance, strike } from "./damage.ts";
import { standardParty } from "./fixtures.ts";
import { isFree } from "./grid.ts";
import { realParty, BASELINE } from "./roster.ts";
import { singleTargets } from "./targets.ts";
import { layTerrain } from "./terrain.ts";
import type { AbilityDef, Battle, Combatant } from "./types.ts";

const scion = (id: number, col: number, row: number): Combatant => ({ ...standardParty(id, 9, id)[0]!, id, col, row, mods: {}, statuses: [], flags: [] });
const foe = (id: number, col: number, row: number) => enemyCombatant("barrow_skeleton", { id, level: 3, col, row });
const lay = (b: Battle, side: "party" | "enemy", col: number, row: number, id: string) => (b.terrain ??= []).push({ side, col, row, id });

describe("battle terrain", () => {
  it("lays a few cells on each side, never under anyone, the same for the same seed", () => {
    const one = bossBattle(4, realParty(4, 9, BASELINE), "sahagin_chief", 3);
    const two = bossBattle(4, realParty(4, 9, BASELINE), "sahagin_chief", 3);
    expect(one.terrain).toEqual(two.terrain);
    for (const side of ["party", "enemy"] as const) {
      const n = one.terrain!.filter((g) => g.side === side).length;
      expect(n).toBeGreaterThanOrEqual(TUNING.combat.terrain.perSide[0]);
      expect(n).toBeLessThanOrEqual(TUNING.combat.terrain.perSide[1]);
    }
    for (const g of one.terrain!) expect(one.units.some((u) => u.side === g.side && u.col === g.col && u.row === g.row)).toBe(false);
    const b = newBattle(1, [scion(1, 0, 0)]);
    layTerrain(b, 9, "drowned_marches");
    expect(b.terrain!.every((g) => !TERRAIN_BY_ID.get(g.id)!.pools || TERRAIN_BY_ID.get(g.id)!.pools!.includes("drowned_marches"))).toBe(true);
  });

  it("charges more CT to step into Mire, and nothing may stand on a Standing Stone", () => {
    const u = scion(1, 1, 3);
    const b = newBattle(1, [u, foe(9, 0, 3)]);
    lay(b, "party", 1, 4, "mire");
    lay(b, "party", 1, 2, "standing_stone");
    expect(isFree(b, "party", 1, 2)).toBe(false);
    b.actor = u.id;
    u.ct = 100;
    move(b, u, 1, 4);
    const plain = scion(2, 1, 3);
    const b2 = newBattle(1, [plain, foe(9, 0, 3)]);
    b2.actor = plain.id;
    plain.ct = 100;
    move(b2, plain, 1, 4);
    expect(plain.ct - u.ct).toBe(TERRAIN_BY_ID.get("mire")!.moveCt);
  });

  it("hides whoever stands in Briar from physical blows, and a Standing Stone keeps arrows off the one behind it", () => {
    const e = foe(9, 0, 3);
    const t = scion(1, 1, 3);
    const b = newBattle(1, [e, t]);
    const HIT: AbilityDef = { id: "hit", shape: "single", side: "foe", power: 1 };
    const open = hitChance(e, t, HIT, b);
    lay(b, "party", 1, 3, "briar");
    expect(hitChance(e, t, HIT, b)).toBeLessThan(open);
    const shot: AbilityDef = { id: "shot", shape: "single", side: "foe", power: 1, reach: "ranged" };
    expect(singleTargets(b, e, shot)).toContain(t);
    lay(b, "party", 0, 3, "standing_stone");
    expect(singleTargets(b, e, shot)).not.toContain(t);
  });

  it("feeds spells on a Leyline and an element on its own ground, dealt and taken", () => {
    const BOLT: AbilityDef = { id: "bolt", shape: "single", side: "foe", power: 1, kind: "magic", element: "fire" };
    const dmg = (ground?: [string, "party" | "enemy"]) => {
      const u = scion(1, 1, 3);
      const t = foe(9, 0, 3);
      t.hp = t.maxHp = 9999;
      const b = newBattle(1, [u, t]);
      if (ground) lay(b, ground[1], ground[1] === "party" ? 1 : 0, 3, ground[0]);
      u.flags.push("sure_hit");
      const r = strike(b, createRng(1), u, t, BOLT);
      return r.damage;
    };
    const plain = dmg();
    expect(dmg(["leyline", "party"])).toBeGreaterThan(plain);
    expect(dmg(["embers", "enemy"])).toBeGreaterThan(plain);
    expect(dmg(["shallows", "enemy"])).toBe(plain);
  });

  it("leaves a boss's elemental area ability's ground where it lands, and it fades", () => {
    const b = bossBattle(1, realParty(1, 9, BASELINE), "sahagin_chief", 3);
    b.terrain = [];
    const chief = b.units.find((u) => u.enemy === "sahagin_chief")!;
    resolve(b, createRng(1), chief, abilityOf(chief, "tide_call")!, { side: "party", col: 0, row: 3 });
    const laid = b.events.filter((e) => e.t === "ground" && e.id === "shallows");
    expect(laid.length).toBeGreaterThan(0);
    const until = b.terrain![0]!.until!;
    while (b.tick < until) step(b, createRng(1));
    expect(b.terrain).toEqual([]);
    expect(b.events.some((e) => e.t === "ground" && e.id === null)).toBe(true);
  });
});
