// Bosses against a big party (Josh 2026-12-06, DECISIONS 11l): the Sahagin Chief against two Houses'
// eight Scions was "really a bit too weak"; he needed reinforcements and area pressure.
import { describe, expect, it } from "vitest";
import { bossBattle, bossPhases } from "./bosses.ts";
import { decide } from "./gambits.ts";
import { realParty, BASELINE } from "./roster.ts";
import { simulate } from "./sim.ts";
import { createRng } from "../../../rng.ts";
import { TUNING } from "../tuning.ts";
import { BOSS_BY_ID } from "../content.ts";
import type { Battle } from "./types.ts";

const P = TUNING.enemies.bosses.bigParty;
const EIGHT = [...BASELINE, ...BASELINE];
const adds = (b: Battle) => b.units.filter((u) => u.side === "enemy" && !u.dead && u.tags.includes("add"));
const scaled = Math.round(3 * P.addsMult) + Math.round(1 * P.addsMult);
const chief = (b: Battle) => b.units.find((u) => u.enemy === "sahagin_chief")!;

describe("a boss against a big party", () => {
  it("brings more adds and more HP against eight Scions, and nothing extra against four", () => {
    const small = bossBattle(1, realParty(1, 6, BASELINE), "sahagin_chief", 2);
    const big = bossBattle(1, realParty(1, 6, EIGHT), "sahagin_chief", 2);
    expect(adds(small)).toHaveLength(4);
    expect(adds(big)).toHaveLength(scaled);
    expect(chief(big).maxHp).toBe(Math.round(chief(small).maxHp * (1 + P.hpPct / 100)));
    expect(adds(big).every((u) => u.mods.bigParty)).toBe(true);
    expect(chief(small).mods.bigParty).toBeUndefined();
  });

  it("calls its adds once more when one is left", () => {
    const b = bossBattle(1, realParty(1, 6, EIGHT), "sahagin_chief", 2);
    for (const u of adds(b).slice(1)) u.dead = true;
    bossPhases(b);
    expect(adds(b).length).toBe(1 + scaled);
    expect(chief(b).flags).toContain("reinforced");
    for (const u of adds(b).slice(1)) u.dead = true;
    bossPhases(b);
    expect(adds(b)).toHaveLength(1);
  });

  it("reaches for an area ability on its pressure turns, statuses first", () => {
    const b = bossBattle(1, realParty(1, 6, EIGHT), "sahagin_chief", 2);
    const boss = chief(b);
    boss.turns = P.areaEvery;
    const plan = decide(b, createRng(1), boss);
    expect(plan.action).toMatchObject({ do: "ability", ability: "tide_call" });
    const siren = adds(b).find((u) => u.enemy === "marsh_siren")!;
    siren.turns = P.areaEvery;
    expect(decide(b, createRng(1), siren).action).toMatchObject({ do: "ability", ability: "siren_song" });
    boss.turns = 1;
    expect(decide(b, createRng(1), boss).action).not.toMatchObject({ ability: "tide_call" });
  });

  it("is still fought to the end by the bots", () => {
    expect(BOSS_BY_ID.get("sahagin_chief")).toBeDefined();
    for (let seed = 1; seed <= 3; seed++) expect(simulate(bossBattle(seed, realParty(seed, 6, EIGHT), "sahagin_chief", 2)).outcome).toBeDefined();
  });
});
