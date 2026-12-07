// Monsters that strike and follow up, and telegraphs laid beside each other (Josh 2026-12-07: "monsters in
// some cases do damage immediately and then a follow up attack … Or maybe they like to layer telegraphed attacks").
import { describe, expect, it } from "vitest";
import { createRng } from "../../rng.ts";
import { act } from "./combat/battle.ts";
import { enemyCombatant, newBattle } from "./combat/build.ts";
import { standardParty } from "./combat/fixtures.ts";
import { shapeCells } from "./combat/grid.ts";
import { bestCell, cellOf } from "./combat/targets.ts";
import type { Combatant } from "./combat/types.ts";
import { ENEMIES } from "./content.ts";

const party = (): Combatant[] => standardParty(4, 9, 1).map((u) => ({ ...u, hp: 9999, maxHp: 9999, statuses: [], flags: [], mods: {} }));

describe("a blow with a follow-up", () => {
  it("lands at once, then starts the telegraphed follow-up at the same mark", () => {
    const ogre = enemyCombatant("beast_ogre", { id: 50, level: 4, col: 0, row: 3 });
    const [a, ...rest] = party();
    a!.row = 3;
    const b = newBattle(1, [a!, ...rest, ogre]);
    b.actor = ogre.id;
    ogre.ct = 100;
    act(b, createRng(3), ogre, { do: "ability", ability: "smash", target: cellOf(a!) });
    expect(b.events.some((e) => e.t === "use" && e.unit === ogre.id && e.ability === "smash")).toBe(true);
    expect(ogre.charge?.ability.id).toBe("stomp");
    expect(b.events.find((e) => e.t === "charge" && e.unit === ogre.id)).toMatchObject({ ability: "stomp", telegraph: true, target: cellOf(a!) });
  });

  it("names only a charged ability of the same enemy", () => {
    for (const e of ENEMIES) {
      for (const ab of e.abilities) {
        if (!ab.followUp) continue;
        const next = e.abilities.find((x) => x.id === ab.followUp);
        expect(next?.charge, `${e.id}.${ab.id}`).toBeGreaterThan(0);
        expect(next?.telegraph, `${e.id}.${ab.id}`).toBe(true);
      }
    }
  });
});

describe("layered telegraphs", () => {
  it("lays a second warned area over the cells beside the first, where the party would step", () => {
    const [a, c, d, f] = party();
    const tester = enemyCombatant("beast_ogre", { id: 50, level: 4, col: 0, row: 0 });
    const other = enemyCombatant("beast_ogre", { id: 51, level: 4, col: 0, row: 6 });
    // One Scion on each of the first four rows: a row strike hits one wherever it falls, so only the layering moves it.
    for (const [u, row] of [[a!, 0], [c!, 1], [d!, 2], [f!, 3]] as const) {
      u.row = row;
      u.col = 0;
    }
    const b = newBattle(1, [a!, c!, d!, f!, tester, other]);
    const stomp = tester.abilities.find((x) => x.id === "stomp")!;
    const sweep = { ...stomp, shape: "row" };
    const alone = bestCell(b, tester, sweep, "party");
    const band = { ...stomp, shape: "band:3" };
    other.charge = { ability: band, target: { side: "party", col: 0, row: 1 }, ticks: 60 };
    const layered = bestCell(b, tester, sweep, "party");
    const first = new Set(shapeCells(band.shape, { side: "party", col: 0, row: 1 }, other).map((x) => `${x.col}:${x.row}`));
    const covers = (at: typeof alone) => shapeCells(sweep.shape, at, tester).filter((x) => !first.has(`${x.col}:${x.row}`)).length;
    expect(layered).not.toEqual(alone);
    expect(layered.row).toBe(3);
    expect(covers(layered)).toBeGreaterThan(0);
  });
});
