// Building plots (Josh 2026-12-06, DECISIONS 11p): a House builds only on its district's plots, and a Scion
// can spend the Year clearing trees, fields, graves or rocks into another.
import { TUNING } from "./tuning.ts";
import { describe, expect, it } from "vitest";
import { cannotAssign } from "./assign.ts";
import { yearOfAssignments } from "./assign.ts";
import { botAssign } from "./bot.ts";
import { sovereignPact as g, type SovMove, type SovState } from "./index.ts";
import { cellAt, clearCells, layoutOf, plotsOf, plotsTaken } from "./plots.ts";
import { calm, campaign } from "./testing.ts";
import { cannotBuild } from "./town.ts";

const move = (s: SovState, m: SovMove): SovState => {
  const r = g.applyMove(s, "p1", m);
  if (!r.ok) throw new Error(r.error);
  return r.state;
};
const EIGHT = { farm: 1, lumber_camp: 1, quarry: 1, mine: 1, forge: 1, chapel: 1, infirmary: 1, shrine: 1 };

function chateau(): SovState {
  const s = calm(campaign(1, 5));
  Object.assign(s.houses[0]!, { seat: "chateau", gold: 999, stores: { grain: 999, timber: 999, stone: 999, iron: 999, essence: 99 }, buildings: { ...EIGHT } });
  return s;
}

describe("building plots", () => {
  it("gives each Seat 8 plots and refuses a ninth building, though an upgrade stands where it is", () => {
    const s = chateau();
    expect(plotsOf(s, 0)).toBe(8);
    expect(plotsTaken(s.houses[0]!)).toBe(8);
    expect(cannotBuild(s, 0, "vault")).toMatch(/Every plot is taken/);
    expect(cannotBuild(s, 0, "farm")).toBeNull();
  });

  it("lets a Scion clear trees, one to a square, never a wall, water or a recruit, and the cleared ground is a plot at the Reckoning", () => {
    let s = chateau();
    const rows = layoutOf("chateau");
    const tree = cellAt(rows, 0, 0); // "t0##1": trees at the top left
    const hall = cellAt(rows, 2, 0);
    const [a, b] = s.people.filter((p) => p.host === 0 && p.status === "scion");
    const recruit = s.people.find((p) => p.host === 0 && p.status === "recruit");
    expect(cannotAssign(s, 0, { person: a!.id, to: "clear", at: String(hall) })).toMatch(/trees, fields, graves or rocks/);
    if (recruit) expect(cannotAssign(s, 0, { person: recruit.id, to: "clear", at: String(tree) })).toMatch(/recruit/);
    s = move(s, { type: "assign", person: a!.id, to: "clear", at: String(tree) });
    expect(cannotAssign(s, 0, { person: b!.id, to: "clear", at: String(tree) })).toMatch(/no free slot/);
    const timber = s.houses[0]!.stores.timber ?? 0;
    yearOfAssignments(s);
    expect(s.houses[0]!.cleared).toEqual([tree]);
    // The felled trees go to the stores (Josh 2026-12-06).
    expect(s.houses[0]!.stores.timber).toBe(timber + TUNING.assignments.clearYield.t!.timber!);
    expect(s.log.at(-1)).toMatch(/clears the trees for House .*, and brings in 8 Timber\./);
    expect(s.assign[a!.id]).toBeUndefined();
    expect(plotsOf(s, 0)).toBe(9);
    expect(cannotBuild(s, 0, "vault")).toBeNull();
    expect(clearCells(s, 0)).not.toContain(tree);
    expect(cannotAssign(s, 0, { person: b!.id, to: "clear", at: String(tree) })).toMatch(/trees, fields, graves or rocks/);
  });

  it("has a bot out of plots set one Scion to clearing", () => {
    let s = chateau();
    for (let i = 0; i < 30; i++) {
      const m = botAssign(s, 0);
      if (!m) break;
      s = move(s, { type: "assign", ...m } as SovMove);
    }
    const clearing = Object.values(s.assign).filter((a) => a.to === "clear");
    expect(clearing).toHaveLength(1);
    expect(clearCells(s, 0)).toContain(Number(clearing[0]!.at));
  });
});
