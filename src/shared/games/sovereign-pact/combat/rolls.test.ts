// Josh 2026-12-02: "Status ailment rolls in combat log".
import { describe, expect, it } from "vitest";
import { createRng } from "../../../rng.ts";
import { enemyCombatant, newBattle } from "./build.ts";
import { describeEvent } from "./render.ts";
import { tryStatus } from "./status.ts";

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
