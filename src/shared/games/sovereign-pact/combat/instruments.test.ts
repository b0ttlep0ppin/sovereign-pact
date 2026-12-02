// Josh 2026-12-02: instruments are accessories, so Minstrels fight with bows and knives; Quiet Mind and Hold Fast.
import { describe, expect, it } from "vitest";
import { createRng } from "../../../rng.ts";
import { ABILITY_SET_BY_JOB } from "../content.ts";
import { promote, rollRecruit } from "../generate.ts";
import { baseOf, equipStarter, gearTotals, itemById } from "../items.ts";
import { campaign } from "../testing.ts";
import { TUNING } from "../tuning.ts";
import { act } from "./battle.ts";
import { enemyCombatant, newBattle, scionCombatant } from "./build.ts";
import { songMult } from "./songs.ts";

describe("instruments", () => {
  it("are worn as an accessory, beside a Minstrel's bow, and lift their songs", () => {
    const s = campaign(1);
    const i = s.people.findIndex((x) => x.status === "scion");
    s.people[i] = promote({ ...s.people[i]!, gear: {} }, "minstrel");
    const p = s.people[i]!;
    equipStarter(s, p);
    expect(baseOf(itemById(s, p.gear.main)!).type).toBe("bow");
    expect(baseOf(itemById(s, p.gear.acc1)!).type).toBe("instrument");
    const u = scionCombatant(p, { id: 1, col: 2, row: 0, gear: gearTotals(s, p) });
    expect(songMult(u)).toBe(1 + TUNING.items.instrumentSongPct / 100);
    u.mods.noInstruments = 1;
    expect(songMult(u)).toBe(1);
  });
});

describe("defend passives", () => {
  it("give back MP (Quiet Mind) and HP (Hold Fast) on Defend", () => {
    const magus = ABILITY_SET_BY_JOB.get("magus")!.passives.find((x) => x.id === "quiet_mind")!;
    const soldier = ABILITY_SET_BY_JOB.get("soldier")!.passives.find((x) => x.id === "hold_fast")!;
    expect([magus.jp, soldier.jp]).toEqual([50, 50]);
    const u = scionCombatant(promote(rollRecruit(createRng(1), 1, 0), "magus"), { id: 1, col: 0, row: 0 });
    Object.assign(u.mods, magus.mods, soldier.mods);
    u.mp = 0;
    u.hp = 1;
    const b = newBattle(1, [u, enemyCombatant("barrow_skeleton", { id: 9, level: 1, col: 0, row: 0 })]);
    b.actor = u.id;
    b.acted = false;
    act(b, createRng(1), u, { do: "defend" });
    expect(u.mp).toBe(Math.max(1, Math.round(u.maxMp * 0.05)));
    expect(u.hp).toBe(1 + Math.max(1, Math.round(u.maxHp * 0.05)));
  });
});
