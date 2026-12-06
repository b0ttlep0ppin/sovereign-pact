// Building plots (Josh 2026-12-06: "Scions should be able to clear the occupied squares in house layouts
// (such as trees) in order to get more slots to build on, but it just takes their time for the year"):
// a House builds only on its district's plots. Its Seat's layout gives eight; a Scion or Retired set to
// clear a cell of trees, fields, graves or rocks spends the Year on it, and at the Reckoning it is a plot.
import { SEAT_BY_ID } from "./content.ts";
import type { House, SovState } from "./state.ts";

/** Scenery that can be cleared into a plot; walls, water and the hall cannot. */
export const CLEARABLE = new Set(["t", "f", "+", "^"]);
export const CLEARED_NAMES: Record<string, string> = { t: "trees", f: "fields", "+": "graves", "^": "rocks" };

const FALLBACK = ["w0##1", "w2##3", "w4567", "wwwww"];

/** The Seat's layout rows (a Seat without one takes the Keep's). */
export const layoutOf = (seat: string): string[] => SEAT_BY_ID.get(seat)?.layout ?? SEAT_BY_ID.get("keep")?.layout ?? FALLBACK;

/** A cell's number: row by row from the top left, over the layout's widest row. */
export const cellAt = (rows: string[], col: number, row: number): number => row * Math.max(...rows.map((r) => r.length)) + col;

/** What stands at a cell number: a layout character, or undefined off the layout. */
export function cellKind(rows: string[], cell: number): string | undefined {
  const w = Math.max(...rows.map((r) => r.length));
  return rows[Math.floor(cell / w)]?.[cell % w];
}

/** How many buildings House `house` can have: its layout's plots and the ground it has cleared. */
export function plotsOf(s: SovState, house: number): number {
  const h = s.houses[house]!;
  return layoutOf(h.seat).join("").replace(/[^0-9]/g, "").length + (h.cleared?.length ?? 0);
}

/** The buildings standing or begun: each holds a plot. */
export const plotsTaken = (h: House): number => new Set([...Object.keys(h.buildings).filter((b) => (h.buildings[b] ?? 0) > 0), ...h.works]).size;

/** Whether `cell` of House `house`'s district is scenery it may still clear. */
export function clearable(s: SovState, house: number, cell: number): boolean {
  const h = s.houses[house]!;
  return CLEARABLE.has(cellKind(layoutOf(h.seat), cell) ?? "") && !h.cleared?.includes(cell);
}

/** Every cell House `house` may still clear, in reading order. */
export function clearCells(s: SovState, house: number): number[] {
  const rows = layoutOf(s.houses[house]!.seat);
  const w = Math.max(...rows.map((r) => r.length));
  return Array.from({ length: rows.length * w }, (_, c) => c).filter((c) => clearable(s, house, c));
}
