// Twin Cast (Abjurer), Counter Arrow (Sword Saint) and Counter Magic (Ravager), Josh 2026-12-06.
import { describe, expect, it } from "vitest";
import { createRng } from "../../rng.ts";
import { act, endTurn, move } from "./combat/battle.ts";
import { newBattle } from "./combat/build.ts";
import { strike } from "./combat/damage.ts";
import { standardParty } from "./combat/fixtures.ts";
import { cellOf } from "./combat/targets.ts";
import type { AbilityDef, Battle, Combatant } from "./combat/types.ts";
import { ABILITY_SET_BY_JOB, ACTIVE_BY_ID, JOB_PASSIVE_BY_ID } from "./content.ts";

const party = (): Combatant[] => standardParty(1, 9, 1).map((u) => ({ ...u, mp: 200, maxMp: 200, statuses: [], flags: [], mods: {} }));
const asFoe = (u: Combatant, id: number): Combatant => ({ ...u, id, side: "enemy", col: 0, row: 3, hp: 9999, maxHp: 9999 });
const passives = (b: Battle) => b.events.filter((e) => e.t === "passive");

describe("the echo passives", () => {
  it("sit on the Jobs Josh named", () => {
    const has = (job: string, id: string) => ABILITY_SET_BY_JOB.get(job as "abjurer")!.passives.some((p) => p.id === id);
    expect(has("abjurer", "twin_cast")).toBe(true);
    expect(has("sword_saint", "counter_arrow")).toBe(true);
    expect(has("ravager", "counter_magic")).toBe(true);
    expect(JOB_PASSIVE_BY_ID.get("twin_cast")?.mods).toEqual({ twinCast: 25 });
  });

  it("casts a spell twice with Twin Cast, the echo on another ally", () => {
    const [u, a, c, d] = party();
    u!.abilities = ABILITY_SET_BY_JOB.get("abjurer")!.actives;
    u!.mods = { twinCast: 100 };
    // A foe on the field, so the battle is still on.
    const b = newBattle(1, [u!, a!, c!, asFoe(d!, 20)]);
    b.actor = u!.id;
    u!.ct = 200;
    const mp = u!.mp;
    act(b, createRng(1), u!, { do: "ability", ability: "barrier", target: cellOf(a!) });
    expect(passives(b)).toEqual([{ t: "passive", unit: u!.id, name: "Twin Cast" }]);
    expect(a!.statuses.some((s) => s.id === "shield")).toBe(true);
    expect([u!, c!].some((x) => x.statuses.some((s) => s.id === "shield"))).toBe(true);
    // The echo is free.
    expect(mp - u!.mp).toBe(ACTIVE_BY_ID.get("barrier")!.mp);
  });

  it("answers a shot with Counter Arrow, and a spell with Counter Magic, but not the other", () => {
    const [saint, archer] = party();
    saint!.mods = { counterArrow: 100 };
    const shooter = asFoe({ ...archer!, weapon: { ...archer!.weapon, reach: "ranged" }, flags: Array<string>(5).fill("sure_hit") }, 20);
    let b = newBattle(1, [saint!, shooter]);
    strike(b, createRng(2), shooter, saint!, { id: "attack", name: "Attack", shape: "single", side: "foe", power: 1 });
    expect(passives(b).map((e) => e.name)).toEqual(["Counter Arrow"]);
    expect(b.events.some((e) => e.t === "hit" && e.unit === saint!.id && e.target === shooter.id)).toBe(true);

    const [ravager, magus] = party();
    ravager!.mods = { counterMagic: 100, counterArrow: 0 };
    const caster = asFoe({ ...magus!, flags: Array<string>(5).fill("sure_hit") }, 21);
    b = newBattle(1, [ravager!, caster]);
    const ember: AbilityDef = ACTIVE_BY_ID.get("ember")!;
    strike(b, createRng(3), caster, ravager!, ember);
    expect(passives(b).map((e) => e.name)).toEqual(["Counter Magic"]);
    // A shot does nothing for Counter Magic.
    b = newBattle(1, [ravager!, shooter]);
    strike(b, createRng(4), shooter, ravager!, { id: "attack", name: "Attack", shape: "single", side: "foe", power: 1 });
    expect(passives(b)).toEqual([]);
  });
});

describe("a charge begun", () => {
  it("still leaves the step after it, and stays aimed where it was (Josh 2026-12-06)", () => {
    const [u, , , d] = party();
    u!.abilities = ABILITY_SET_BY_JOB.get("magus")!.actives;
    u!.col = 1;
    const foe = asFoe(d!, 20);
    const b = newBattle(1, [u!, foe]);
    b.actor = u!.id;
    u!.ct = 200;
    const at = cellOf(foe);
    act(b, createRng(1), u!, { do: "ability", ability: "firestorm", target: at }, true);
    expect(u!.charge?.ability.id).toBe("firestorm");
    expect(b.actor).toBe(u!.id);
    move(b, u!, 2, u!.row);
    endTurn(b, createRng(1), u!);
    expect(u!.col).toBe(2);
    expect(u!.charge?.target).toEqual(at);
    expect(b.actor).toBeNull();
  });
});
