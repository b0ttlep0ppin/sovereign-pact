// Who an ability can be aimed at and whom it hits when it lands (§10.2–10.3).
import type { Rng } from "../../../rng.ts";
import { TUNING } from "../tuning.ts";
import { reachOf } from "./damage.ts";
import { cellsOf, frontEachRow, hasStatus, isFree, lineTargets, meleeTargets, other, shapeCells, standing, unitsIn, unseen, untouchable } from "./grid.ts";
import { sightBlocked } from "./terrain.ts";
import { ROWS, type AbilityDef, type Battle, type Cell, type Combatant, type Side } from "./types.ts";

/** The side `u` fights for: a Charmed combatant fights for the other one (§10.8). */
export const allegiance = (u: Combatant): Side => (hasStatus(u, "charm") ? other(u.side) : u.side);

/** The grid an ability lands on, from the user's point of view. */
export const targetSide = (u: Combatant, ab: AbilityDef): Side => (ab.side === "foe" ? other(allegiance(u)) : allegiance(u));

/** Shapes that are aimed at one combatant rather than an area. */
export const isSingle = (ab: AbilityDef) => ab.shape === "single" || ab.shape === "lob";

/** Distance across the gap, for `nearest`: both sides' columns count from the gap. */
export const crossDistance = (a: Combatant, b: Combatant) =>
  a.side === b.side ? Math.abs(a.col - b.col) + Math.abs(a.row - b.row) : a.col + b.col + 1 + Math.abs(a.row - b.row);

/**
 * Combatants `u` may pick for a single-target `ab` (§10.3): melee follows the reach rules, and a Scion's
 * melee reaches three ranks: from Middle only E1–E2, from Back only E1. A Scion's melee is lenient
 * about rows (DECISIONS 8am): it reaches the front-most foe of every row (tuning `scionMelee.rowReach`),
 * so any foe with nothing standing in front of it. Down and Hidden are not single-targetable by foes
 * (§10.9, §10.8); allies can always be picked.
 */
export function singleTargets(b: Battle, u: Combatant, ab: AbilityDef): Combatant[] {
  // Charge! picks from where the run ends.
  if (ab.rush) {
    const col = rushCol(b, u, ab.rush);
    if (col !== u.col) {
      const from = u.col;
      u.col = col;
      try {
        return singleTargets(b, u, { ...ab, rush: undefined });
      } finally {
        u.col = from;
      }
    }
  }
  const side = targetSide(u, ab);
  if (ab.side === "self") return [u];
  // Rescue swaps with a one-cell ally in the user's own row.
  if (ab.swap) return b.units.filter((t) => !t.dead && t.side === side && t.id !== u.id && !t.hazard && t.row === u.row && t.size[0] * t.size[1] === 1 && t.partOf === undefined);
  if (ab.side === "ally") return b.units.filter((t) => !t.dead && t.side === side && !t.hazard && (ab.kind !== "heal" || !t.down) && (!ab.interpose || t.id !== u.id));
  const reach = reachOf(u, ab);
  // A Standing Stone keeps ranged shots and single spells off whoever is behind it in its row (terrain.ts).
  if (reach === "ranged" || ab.leap || side === u.side) return standing(b, side).filter((t) => !unseen(t) && (side === u.side || ab.leap || !sightBlocked(b, t)));
  // A lurker that leapt in stands among the Scions: every Scion's melee reaches it (§14.3).
  const exposed = standing(b, side).filter((t) => hasStatus(t, "exposed"));
  if (u.side === "party") {
    const { rowReach, nearestIfNone } = TUNING.combat.scionMelee;
    // Three ranks of reach (Josh 2026-12-02): Front reaches every enemy column, Middle E1–E2, Back E1; a
    // reach weapon one rank further. The front-most foe of a row still stands in the way.
    const deepest = TUNING.combat.scionMelee.ranks - 1 - u.col + (reach === "reach" ? 1 : 0);
    const within = (n: number) => meleeTargets(b, u, reach, n).filter((t) => t.col <= deepest);
    let found = within(rowReach);
    for (let n = rowReach + 1; nearestIfNone && !found.length && n < ROWS; n++) found = within(n);
    return [...new Set([...found, ...exposed])];
  }
  // A Vagabond who lunged in stands Exposed: every foe's melee reaches them (§12.6).
  return [...new Set([...meleeTargets(b, u, reach), ...exposed])];
}

/** Where a run of up to `cells` toward the Front of `u`'s row stops: the last free cell before anything in the way. */
export function rushCol(b: Battle, u: Combatant, cells: number): number {
  let col = u.col;
  while (col > 0 && u.col - col < cells && u.size[0] * u.size[1] === 1 && isFree(b, u.side, col - 1, u.row, u.size, u.id)) col--;
  return col;
}

/** The cell a combatant stands on (its top-left), for aiming. */
export const cellOf = (t: Combatant): Cell => ({ side: t.side, col: t.col, row: t.row });

/** Whom an ability hits when it resolves at `at` (each combatant once, §14.1). */
export function resolveTargets(b: Battle, rng: Rng, u: Combatant, ab: AbilityDef, at: Cell, homingOn?: number): Combatant[] {
  const side = targetSide(u, ab);
  const [name, arg] = ab.shape.split(":") as [string, string | undefined];
  const n = Number(arg ?? 1);
  const foes = () => standing(b, side).filter((t) => !unseen(t) || ab.side !== "foe");
  switch (name) {
    case "single":
    case "lob": {
      const followed = homingOn !== undefined ? b.units.find((t) => t.id === homingOn && !t.dead) : undefined;
      if (followed) return [followed];
      const there = unitsIn(b, [at]).filter((t) => t.side === side && (!untouchable(t) || ab.side !== "foe"));
      // A single strike on a Down Scion only lands if it was aimed at them while Down (finish, AoE); otherwise it misses the cell.
      return there.filter((t) => !t.down || ab.side !== "foe");
    }
    case "line":
      return lineTargets(b, u, n, u.row).filter((t) => t.side === side && (!untouchable(t) || ab.side !== "foe"));
    case "front_each_row":
      return frontEachRow(b, side).filter((t) => !t.dead && (!untouchable(t) || ab.side !== "foe"));
    case "nearest":
      return foes()
        .sort((x, y) => crossDistance(u, x) - crossDistance(u, y) || x.id - y.id)
        .slice(0, n);
    case "random": {
      const pool = foes();
      return pool.length ? Array.from({ length: n }, () => rng.pick(pool)) : [];
    }
    default: {
      const cells = shapeCells(ab.shape, at, u).map((c) => ({ ...c, side: name === "self" || name === "adjacent" || name === "ring" ? u.side : side }));
      return unitsIn(b, cells).filter((t) => (t.side === side && (!untouchable(t) || ab.side !== "foe")) || name === "self");
    }
  }
}

/** For AoE aiming: the cell of `side` whose shape covers the most standing combatants. */
export function bestCell(b: Battle, u: Combatant, ab: AbilityDef, side: Side): Cell {
  let best: Cell = { side, col: 0, row: 0 };
  let most = -1;
  const escapes = ab.telegraph && u.side === "enemy" ? escapeCells(b, u, side) : undefined;
  for (let col = 0; col < 3; col++) {
    for (let row = 0; row < 8; row++) {
      const cell = { side, col, row };
      const cells = shapeCells(ab.shape, cell, u);
      const hit = unitsIn(b, cells).filter((t) => t.side === side && !t.dead && !t.down).length;
      // Telegraphs layered (Josh 2026-12-07: "they like to layer telegraphed attacks together so that its harder
      // to evade them"): a foe's warned area reaches for the cells next to an ally's, where the party would step.
      const score = hit * 10 + (escapes ? 4 * cells.filter((c) => escapes.has(`${c.col}:${c.row}`)).length : 0);
      if (score > most) {
        most = score;
        best = cell;
      }
    }
  }
  return best;
}

/** The free cells one step outside the areas `u`'s allies are winding up a telegraphed move on, on `side`. */
function escapeCells(b: Battle, u: Combatant, side: Side): Set<string> {
  const marked = new Set(
    b.units
      .filter((x) => x.side === u.side && x.id !== u.id && !x.dead && x.charge?.ability.telegraph && x.charge.target.side === side)
      .flatMap((x) => shapeCells(x.charge!.ability.shape, x.charge!.target, x).map((c) => `${c.col}:${c.row}`)),
  );
  const out = new Set<string>();
  for (const k of marked) {
    const [col, row] = k.split(":").map(Number) as [number, number];
    for (const [dc, dr] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as const) {
      const n = `${col + dc}:${row + dr}`;
      if (col + dc >= 0 && col + dc < 3 && row + dr >= 0 && row + dr < 8 && !marked.has(n)) out.add(n);
    }
  }
  return out;
}

export const occupies = (t: Combatant, cell: Cell) => cellsOf(t).some((c) => c.col === cell.col && c.row === cell.row && c.side === cell.side);
