// Josh 2026-12-02: "Status ailment rolls in combat log".
import { describe, expect, it } from "vitest";
import { createRng } from "../../../rng.ts";
import { enemyCombatant, newBattle } from "./build.ts";
import { describeEvent } from "./render.ts";
import { addStatus, tryStatus } from "./status.ts";
import { step } from "./clock.ts";

describe("ailment rolls in the log", () => {
  it("tells the chance of an ailment in doubt and whether it took", () => {
    const foe = enemyCombatant("barrow_skeleton", { id: 9, level: 1, col: 0, row: 0 });
    const b = newBattle(1, [foe]);
    const landed = tryStatus(b, createRng(3), foe, "blind", 40);
    const roll = b.events.find((e) => e.t === "roll");
    expect(roll).toMatchObject({ t: "roll", target: 9, status: "blind", landed });
    expect(describeEvent(b, roll!)).toMatch(/^Blind on .+: \d+% chance, (it takes|resisted)$/);
  });

  it("says nothing of a sure thing", () => {
    const foe = enemyCombatant("barrow_skeleton", { id: 9, level: 1, col: 0, row: 0 });
    foe.mods = {};
    const b = newBattle(1, [foe]);
    tryStatus(b, createRng(3), foe, "haste", 100);
    expect(b.events.some((e) => e.t === "roll")).toBe(false);
  });
});

describe("an ailment's harm in the log (Josh 2026-12-05)", () => {
  it("names the ailment, one line each", () => {
    const foe = enemyCombatant("beast_bat", { id: 9, level: 1, col: 0, row: 0 });
    foe.maxHp = foe.hp = 500;
    const b = newBattle(1, [foe]);
    addStatus(b, foe, "bleed", 0);
    addStatus(b, foe, "poison", 0);
    const rng = createRng(3);
    for (let i = 0; i < 60 && !b.events.some((e) => e.t === "hit"); i++) step(b, rng);
    const hits = b.events.filter((e) => e.t === "hit");
    expect(hits.map((e) => (e as { of?: string }).of)).toEqual(["poison", "bleed"]);
    expect(describeEvent(b, hits[1]!)).toMatch(/ suffers \d+ Bleed$/);
  });
});
