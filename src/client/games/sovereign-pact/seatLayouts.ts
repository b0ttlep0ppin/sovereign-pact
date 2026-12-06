// Each Seat's district on the Town Map (DECISIONS 8ai): where its hall stands, where buildings go up,
// and what fills the rest, so a Keep's walled yard reads differently from a Harbor House's quay.
// One string per row: '#' the hall (a rectangle), a digit a building plot (filled in that order),
// and the rest scenery: w wall, ~ water, t trees, f fields, + graves, ^ rocks.
import { Content } from "@vibepulse/shared/games/sovereign-pact";

export type Deco = "w" | "~" | "t" | "f" | "+" | "^";
export const DECO_NAMES: Record<Deco, string> = { w: "wall", "~": "water", t: "trees", f: "fields", "+": "graves", "^": "rocks" };

// The rows live with each Seat in content (seats.json), where the rules count its plots (plots.ts).
const LAYOUTS: Record<string, string[]> = Object.fromEntries(Content.SEATS.flatMap((x) => (x.layout ? [[x.id, x.layout]] : [])));

export interface SeatLayout {
  cols: number;
  rows: number;
  /** The hall's box, 1-based grid lines: column, row, width, height. */
  hall: [number, number, number, number];
  /** Plot cells in fill order, 1-based [column, row]. */
  plots: [number, number][];
  /** Scenery, each with its cell number (row by row from the top left, as plots.ts counts). */
  deco: { at: [number, number]; kind: Deco; cell: number }[];
}

function parse(rows: string[]): SeatLayout {
  const width = Math.max(...rows.map((l) => l.length));
  const plots: { n: number; at: [number, number] }[] = [];
  const deco: SeatLayout["deco"] = [];
  const hall: [number, number][] = [];
  rows.forEach((line, r) =>
    [...line].forEach((ch, c) => {
      const at: [number, number] = [c + 1, r + 1];
      if (ch === "#") hall.push(at);
      else if (/\d/.test(ch)) plots.push({ n: Number(ch), at });
      else if (ch in DECO_NAMES) deco.push({ at, kind: ch as Deco, cell: r * width + c });
    }),
  );
  const cs = hall.map((h) => h[0]);
  const rs = hall.map((h) => h[1]);
  const [c0, r0] = [Math.min(...cs), Math.min(...rs)];
  return {
    cols: width,
    rows: rows.length,
    hall: [c0, r0, Math.max(...cs) - c0 + 1, Math.max(...rs) - r0 + 1],
    plots: plots.sort((a, b) => a.n - b.n).map((p) => p.at),
    deco,
  };
}

const PARSED = Object.fromEntries(Object.entries(LAYOUTS).map(([k, v]) => [k, parse(v)]));

/** The Seat's layout with the ground its House cleared turned to plots (in the order cleared), and plain rows added below until every building has one. */
export function layoutFor(seat: string, buildings: number, cleared: readonly number[] = []): SeatLayout {
  const base = PARSED[seat] ?? PARSED.keep!;
  const plots = [...base.plots, ...cleared.flatMap((n) => base.deco.filter((d) => d.cell === n).map((d) => d.at))];
  const deco = base.deco.filter((d) => !cleared.includes(d.cell));
  let rows = base.rows;
  while (plots.length < buildings) {
    rows += 1;
    for (let c = 1; c <= base.cols; c++) plots.push([c, rows]);
  }
  return { ...base, rows, plots, deco };
}

export const SEAT_LAYOUT_IDS = Object.keys(LAYOUTS);
