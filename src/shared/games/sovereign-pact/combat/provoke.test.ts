// Provoke (Josh 2026-12-02): "Provoke doesn't seem to be drawing agro." Most monsters pick by their own
// rule (lowest HP, weakest armor…), so Provoke now draws a share of every single-target pick.
import { describe, expect, it } from "vitest";
import { createRng } from "../../../rng.ts";
import { partyOf } from "../journey.ts";
import { calm, campaign } from "../testing.ts";
import { TUNING } from "../tuning.ts";
import { enemyCombatant } from "./build.ts";
import { choose } from "./gambits.ts";

const pair = () => {
  const s = calm(campaign(1, 5));
  const ids = s.people.filter((x) => x.host === 0 && x.status === "scion").slice(0, 2).map((p) => p.id);
  const [knight, frail] = partyOf(s, ids);
  Object.assign(knight!, { col: 0, row: 0, hp: knight!.maxHp });
  Object.assign(frail!, { col: 0, row: 1, hp: 1 });
  return { knight: knight!, frail: frail! };
};

const share = (rule: string, provoke: boolean): number => {
  const { knight, frail } = pair();
  if (provoke) knight.statuses.push({ id: "provoke", ticks: 300 });
  const foe = enemyCombatant("barrow_skeleton", { id: 99, level: 1, col: 0, row: 4 });
  let hits = 0;
  for (let seed = 1; seed <= 400; seed++) if (choose(createRng(seed), foe, [knight, frail], rule) === knight) hits++;
  return hits / 400;
};

describe("Provoke", () => {
  it("draws a foe that hunts the weakest", () => {
    expect(share("lowest_hp", false)).toBe(0);
    const drawn = share("lowest_hp", true);
    expect(drawn).toBeGreaterThan(TUNING.combat.provokePct / 100 - 0.1);
    expect(drawn).toBeLessThan(TUNING.combat.provokePct / 100 + 0.1);
  });

  it("leaves rules that aim at a place alone", () => {
    expect(share("densest_row", true)).toBe(share("densest_row", false));
  });
});
