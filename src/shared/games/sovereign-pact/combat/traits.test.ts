// Trait clauses that change a battle (Josh 2026-12-05: "check ... that traits actually do stuff"): each
// Scion and House trait's battle clause, read from its content mods.
import { describe, expect, it } from "vitest";
import { createRng } from "../../../rng.ts";
import { HOUSE_TRAIT_BY_ID, TRAIT_BY_ID } from "../content.ts";
import { cannotEquip, mint } from "../items.ts";
import { calm, campaign } from "../testing.ts";
import { TUNING } from "../tuning.ts";
import { abilityOf } from "./battle.ts";
import { enemyCombatant, newBattle, scionCombatant } from "./build.ts";
import { hitChance, offHandPct } from "./damage.ts";
import { applyModifier } from "./encounter.ts";
import { pickWeighted } from "./grid.ts";
import { injure } from "./injury.ts";
import { addStatus } from "./status.ts";
import type { Combatant } from "./types.ts";

const C = TUNING.combat;
const s = calm(campaign(1, 4));
const p = s.people.find((x) => x.status === "scion")!;
/** A Scion with these traits' and House traits' battle mods. */
function scion(traits: string[] = [], house: string[] = [], id = 1): Combatant {
  const u = scionCombatant({ ...p, traits: [] }, { id, col: 0, row: 0 });
  for (const t of traits) for (const [k, v] of Object.entries(TRAIT_BY_ID.get(t)!.mods ?? {})) u.mods[k] = (u.mods[k] ?? 0) + v;
  for (const t of house) for (const [k, v] of Object.entries(HOUSE_TRAIT_BY_ID.get(t)!.mods ?? {})) u.mods[k] = (u.mods[k] ?? 0) + v;
  return u;
}
const foe = () => enemyCombatant("beast_bat", { id: 9, level: 1, col: 0, row: 0 });

describe("Scion traits in battle", () => {
  it("Clumsy doubles the off hand's shortfall; Ambidextrous takes it away", () => {
    expect(offHandPct(scion())).toBe(C.dualWield.offPower);
    expect(offHandPct(scion(["clumsy"]))).toBe(100 - 2 * (100 - C.dualWield.offPower));
    expect(offHandPct(scion(["clumsy", "ambidextrous"]))).toBe(100 - 2 * (100 - C.dualWield.mastery));
  });

  it("Bleeder bleeds twice as long", () => {
    const [a, b] = [scion(), scion(["bleeder"], [], 2)];
    const battle = newBattle(1, [a, b]);
    addStatus(battle, a, "bleed", 100);
    addStatus(battle, b, "bleed", 100);
    expect(b.statuses.find((x) => x.id === "bleed")!.ticks).toBe(200);
    expect(a.statuses.find((x) => x.id === "bleed")!.ticks).toBe(100);
  });

  it("Steady gives an attacker no edge while they charge", () => {
    const u = foe();
    const ab = abilityOf(u, "attack")!;
    const [plain, steady] = [scion(), scion(["steady"])];
    for (const t of [plain, steady]) t.charge = { ability: ab, ticks: 100, at: { side: "party", col: 0, row: 0 } } as never;
    expect(hitChance(u, plain, ab) - hitChance(u, steady, ab)).toBe(Math.min(C.chargingHitBonus, C.hitClamp[1] - hitChance(u, steady, ab)));
  });

  it("Grafted takes no harm on the regrown arm, and still gets a boon", () => {
    const u = scion(["grafted"]);
    const b = newBattle(1, [u]);
    for (let i = 0; i < 20; i++) {
      const r = injure(b, createRng(i), u, "arms", -10);
      expect(r.band === "shrug", r.id).toBe(true);
    }
  });

  it("Beautiful draws the eye", () => {
    const [a, b] = [scion([], [], 1), scion(["beautiful"], [], 2)];
    b.row = 1;
    const rng = createRng(5);
    let hits = 0;
    for (let i = 0; i < 2000; i++) if (pickWeighted(rng, [a, b])!.id === 2) hits++;
    expect(hits / 2000).toBeGreaterThan(0.56);
  });
});

describe("House traits in battle", () => {
  it("Duelists counter more with a one-hand weapon", () => {
    const sword = { kind: "sword", power: 100, acc: 90, crit: 5, reach: "melee", hands: 1 } as const;
    const house = { ...s.houses[0]!, traits: ["duelists"] };
    const plain = scionCombatant({ ...p, traits: [] }, { id: 1, col: 0, row: 0, weapon: sword, house: { ...s.houses[0]!, traits: [] } });
    const duel = scionCombatant({ ...p, traits: [] }, { id: 1, col: 0, row: 0, weapon: sword, house });
    expect(duel.counter - plain.counter).toBe(5);
  });

  it("Drunkards aim badly early; Night-Eyed see through blindness", () => {
    const t = foe();
    const ab = abilityOf(scion(), "attack")!;
    const drunk = scion([], ["drunkards"]);
    const b = newBattle(1, [drunk, t]);
    const early = hitChance(drunk, t, ab, b);
    b.tick = C.drunkTicks;
    expect(hitChance(drunk, t, ab, b) - early).toBe(10);
    const [blind, eyed] = [scion(), scion([], ["night_eyed"])];
    for (const u of [blind, eyed]) u.statuses.push({ id: "blind", ticks: 100 });
    expect(hitChance(eyed, t, ab)).toBeGreaterThan(hitChance(blind, t, ab));
  });

  it("Light Sleepers are up first when ambushed", () => {
    const [u, t] = [scion([], ["light_sleepers"]), foe()];
    t.role = "lurker";
    applyModifier([u, t], "ambush");
    expect(u.ct).toBeGreaterThan(t.ct);
  });

  it("Moon-Cursed Scions can take the werewolf's Form", () => {
    const u = scionCombatant({ ...p, traits: [] }, { id: 1, col: 0, row: 0, house: { ...s.houses[0]!, traits: ["moon_cursed"] } });
    expect(u.abilities.some((a) => a.id === "shift_werewolf")).toBe(true);
  });

  it("Fae Changelings cannot wear heavy armor", () => {
    const t = calm(campaign(1, 4));
    // A Knight may wear plate; their House's fae blood may not.
    const q = t.people.find((x) => x.status === "scion" && x.job === "knight") ?? Object.assign(t.people.find((x) => x.status === "scion")!, { job: "knight" });
    const plate = mint(t, "plate", q.host, 2);
    t.houses[q.house]!.traits = ["fae_changeling"];
    expect(cannotEquip(t, q, plate, "body")).toMatch(/fae blood/);
  });
});
