// Battle terrain (Josh 2026-12-06, DECISIONS 12b: "some squares cost extra CT to move through, provide
// evasion bonus, maybe block LOS, maybe theres a leyline that can amp magic damage"; "enemies can have
// terrain too, and they can be elemental modifiers as well ... incoming and outgoing. Maybe even enemy
// moves affect terrain"). A battle lays a few cells of its pool's ground on each side; a boss's
// telegraphed or charged elemental area ability leaves its element's ground where it lands, for a while.
import { createRng } from "../../../rng.ts";
import { TERRAIN, TERRAIN_BY_ID, type TerrainDef } from "../content.ts";
import type { Element } from "../state.ts";
import { TUNING } from "../tuning.ts";
import { COLS, ROWS, type AbilityDef, type Battle, type Cell, type Combatant, type Side } from "./types.ts";

const T = TUNING.combat.terrain;
const pct = (n: number) => 1 + n / 100;

/** The ground at a cell, if any. */
export function groundAt(b: Battle, side: Side, col: number, row: number): TerrainDef | undefined {
  const g = b.terrain?.find((x) => x.side === side && x.col === col && x.row === row);
  return g ? TERRAIN_BY_ID.get(g.id) : undefined;
}

/** Whether nothing may stand at a cell (a Standing Stone). */
export const solidAt = (b: Battle, side: Side, col: number, row: number): boolean => !!groundAt(b, side, col, row)?.solid;

/** The ground a unit stands on: the first of its cells that has any. */
export function groundOf(b: Battle, u: Combatant): TerrainDef | undefined {
  if (!b.terrain?.length) return undefined;
  for (let c = 0; c < u.size[0]; c++) for (let r = 0; r < u.size[1]; r++) {
    const g = groundAt(b, u.side, u.col + c, u.row + r);
    if (g) return g;
  }
  return undefined;
}

/** The ground's own pick for a pool: kinds the pool may lay, by weight. */
const kindsFor = (pool?: string) => TERRAIN.filter((x) => x.weight > 0 && (!x.pools || (pool !== undefined && x.pools.includes(pool))));

/**
 * Lays a battle's ground: `perSide` cells on each side, on cells nobody stands on, drawn from the pool's
 * kinds. Its own RNG (from the battle's seed), so the fight's rolls are the same with or without it.
 */
export function layTerrain(b: Battle, seed: number, pool?: string): void {
  const kinds = kindsFor(pool);
  if (!kinds.length) return;
  const rng = createRng((seed ^ 0x7e11a5) >>> 0);
  const taken = (side: Side, col: number, row: number) => b.units.some((u) => !u.dead && u.side === side && col >= u.col && col < u.col + u.size[0] && row >= u.row && row < u.row + u.size[1]);
  b.terrain ??= [];
  for (const side of ["party", "enemy"] as const) {
    const [lo, hi] = T.perSide;
    const n = lo + rng.int(hi - lo + 1);
    const free: [number, number][] = [];
    for (let col = 0; col < COLS; col++) for (let row = 0; row < ROWS; row++) if (!taken(side, col, row)) free.push([col, row]);
    for (let i = 0; i < n && free.length; i++) {
      const [col, row] = free.splice(rng.int(free.length), 1)[0]!;
      const total = kinds.reduce((a, k) => a + k.weight, 0);
      let roll = rng.int(total);
      const kind = kinds.find((k) => (roll -= k.weight) < 0)!;
      b.terrain.push({ side, col, row, id: kind.id });
    }
  }
}

/** Extra CT to move a unit into a cell. */
export function moveCt(b: Battle, u: Combatant, col: number, row: number): number {
  return groundAt(b, u.side, col, row)?.moveCt ?? 0;
}

/** Evasion the target's ground lends against a physical blow. */
export const groundEvasion = (b: Battle, t: Combatant): number => groundOf(b, t)?.evasion ?? 0;

/** Whether a Standing Stone in the target's row, nearer its Front, keeps a ranged or single spell off it. */
export function sightBlocked(b: Battle, t: Combatant): boolean {
  if (!b.terrain?.length) return false;
  return b.terrain.some((g) => g.side === t.side && g.col < t.col && g.row >= t.row && g.row < t.row + t.size[1] && TERRAIN_BY_ID.get(g.id)?.blocksSight);
}

/** The damage multiplier the attacker's and the target's ground make: spells on a Leyline, an element on its ground. */
export function groundMult(b: Battle, u: Combatant, t: Combatant, magic: boolean, element: Element | undefined | null): number {
  if (!b.terrain?.length) return 1;
  let m = 1;
  for (const g of [groundOf(b, u), groundOf(b, t)]) {
    if (!g) continue;
    if (magic && g.magicPct) m *= pct(g.magicPct);
    if (element && g.element === element && g.elementPct) m *= pct(g.elementPct);
  }
  return m;
}

/** The ground an element leaves behind. */
const leftBy = (element: Element) => TERRAIN.find((x) => x.element === element);

/** A boss's telegraphed or charged elemental area ability (not one over the whole field) leaves its element's ground on the cells it struck. */
export function scorch(b: Battle, u: Combatant, ab: AbilityDef, cells: Cell[]): void {
  if (!u.boss || !ab.element || !(ab.telegraph || ab.charge) || ab.shape === "all" || ab.shape === "single" || ab.shape === "lob") return;
  const kind = leftBy(ab.element);
  if (!kind) return;
  b.terrain ??= [];
  for (const c of cells) {
    if (solidAt(b, c.side, c.col, c.row)) continue;
    b.terrain = b.terrain.filter((g) => !(g.side === c.side && g.col === c.col && g.row === c.row));
    b.terrain.push({ side: c.side, col: c.col, row: c.row, id: kind.id, until: b.tick + T.ticks });
    b.events.push({ t: "ground", side: c.side, col: c.col, row: c.row, id: kind.id });
  }
}

/** Ground an ability left fades when its time is up. */
export function fadeGround(b: Battle): void {
  if (!b.terrain?.some((g) => g.until !== undefined && b.tick >= g.until)) return;
  for (const g of b.terrain.filter((x) => x.until !== undefined && b.tick >= x.until)) b.events.push({ t: "ground", side: g.side, col: g.col, row: g.row, id: null });
  b.terrain = b.terrain.filter((x) => x.until === undefined || b.tick < x.until);
}
