// Knuckles and claws (Josh 2026-12-05: "claw/knuckle type weapons to provide scaling for pugilists ... but
// they also have that passive so don't invalidate that"): Pugilist skills count them as bare hands.
import { describe, expect, it } from "vitest";
import { ITEM_BASE_BY_ID } from "../content.ts";
import { calm, campaign } from "../testing.ts";
import { TUNING } from "../tuning.ts";
import { scionCombatant } from "./build.ts";

describe("knuckles, claws and Iron Fists", () => {
  const s = calm(campaign(1, 4));
  const p = { ...s.people.find((x) => x.status === "scion")!, level: 20 };
  const knuckles = { kind: "knuckles", power: 30, acc: 95, crit: 8, reach: "melee", hands: 1 } as const;
  const unit = (passives: string[], weapon?: typeof knuckles) => scionCombatant({ ...p, passives }, { id: 1, col: 0, row: 0, ...(weapon ? { weapon } : {}) });

  it("sets bare hands at level × 2 and adds the level to knuckles", () => {
    expect(unit(["iron_fists"]).weapon.power).toBe(40);
    expect(unit([], knuckles).weapon.power).toBe(30);
    expect(unit(["iron_fists"], knuckles).weapon.power).toBe(30 + (40 * TUNING.combat.knucklesIronFistsPct) / 100);
  });

  it("lets Counterpunch work with knuckles on", () => {
    expect(unit(["counterpunch"], knuckles).counter - unit([], knuckles).counter).toBe(25);
  });

  it("has claws, a knuckle weapon that bleeds on a crit", () => {
    expect(ITEM_BASE_BY_ID.get("claws")).toMatchObject({ type: "knuckles", critStatus: "bleed" });
  });
});
