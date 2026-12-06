// The dice behind an event's outcome, told on its card (Josh 2026-12-02: "Dice rolls for town and
// expedition events, so you know whether an outcome is good or not"): where the roll fell, and how much
// of the table would have gone better or worse. Worth is a rough count of boons less banes.
import type { TownEffect, TripEffect } from "./content.ts";

/** A rough worth of an expedition outcome for those it falls on: boons count up, harms down. */
export function tripWorth(list: readonly TripEffect[]): number {
  let n = 0;
  for (const fx of list) {
    n += Math.sign(fx.hp ?? 0) + Math.sign(fx.sanity ?? 0) + Math.sign(fx.mp ?? 0) + Math.sign(fx.tp ?? 0) + Math.sign(fx.durability ?? 0) + (fx.xp ? 1 : 0) + (fx.jp ? 1 : 0) + (fx.item ? 1 : 0) + Math.sign(fx.resources?.gold ?? 0);
    n += Object.values(fx.stat ?? {}).reduce((a, v) => a + Math.sign(v!), 0) + Object.values(fx.growth ?? {}).reduce((a, v) => a + Math.sign(v!), 0);
    if (fx.injury || fx.curse) n -= 3;
    if (fx.scion_lost) n -= 5;
    if (fx.blessing) n += 2;
    const g = fx.gear;
    if (g) n += (g.add ? (g.add === "bad" || g.add === "curse" ? -2 : 1) : 0) + (g.lift ? 1 : 0) + (g.dent ? -1 : 0) + (g.mend ? 1 : 0) + (g.better ? 2 : 0) + (g.lost ? -2 : 0);
  }
  return n;
}

/** A rough worth of a town outcome for the House it falls on (what it does to a named rival counts nothing). */
export function townWorth(list: readonly TownEffect[]): number {
  let n = 0;
  for (const fx of list) {
    if (fx.to === "target") continue;
    n += Math.sign(fx.accord ?? 0) - Math.sign(fx.doom ?? 0) + Math.sign(fx.sanity ?? 0) + Math.sign(fx.recruit_gain ?? 0) - Math.sign(fx.recruits_lost ?? 0) - Math.sign(fx.ruin ?? 0);
    n += Math.sign(Object.values(fx.resources ?? {}).reduce((a: number, v) => a + (v ?? 0), 0));
    if (fx.item) n += fx.item.named ? 3 : 2;
    if (fx.consumable) n += 1;
    if (fx.raise) n += 2;
    if (fx.raze) n -= 3;
    if (fx.gift) n -= 1;
    if (fx.scion) n += tripWorth([fx.scion as TripEffect]);
  }
  return n;
}

/**
 * "The dice: 37 of 100. 20% would have gone better, 40% worse." Higher is always better. `pool` is the table the roll was read on,
 * `landed` the outcome it fell on and `rolled` the roll (0 to the table's total weight − 1). Nothing for a
 * table of one, which no dice decide.
 */
export function luckLine<T extends { w: number }>(pool: readonly T[], landed: T, rolled: number | undefined, worth: (o: T) => number): string | null {
  if (pool.length < 2) return null;
  const total = pool.reduce((n, o) => n + o.w, 0);
  const mine = worth(landed);
  const pct = (f: (o: T) => boolean) => Math.round((100 * pool.filter(f).reduce((n, o) => n + o.w, 0)) / total);
  const better = pct((o) => worth(o) > mine);
  const worse = pct((o) => worth(o) < mine);
  // Told so that a higher roll is always a better one (Josh 2026-12-06: "67 of 100. The worst that could fall"
  // made no sense): the outcomes are laid worst to best, and the roll keeps its place within its own outcome.
  const startIn = (list: readonly T[]) => {
    let at = 0;
    for (const o of list) {
      if (o === landed) return at;
      at += o.w;
    }
    return at;
  };
  const ranked = [...pool].sort((x, y) => worth(x) - worth(y));
  const told = rolled === undefined ? undefined : startIn(ranked) + (rolled - startIn(pool));
  const dice = told === undefined ? "Fortune chose it." : `The dice: ${Math.floor((told * 100) / total) + 1} of 100.`;
  if (!better && !worse) return `${dice} Every outcome on the table was much alike.`;
  if (!better) return `${dice} The best that could fall; ${worse}% would have gone worse.`;
  if (!worse) return `${dice} The worst that could fall; ${better}% would have gone better.`;
  return `${dice} ${better}% would have gone better, ${worse}% worse.`;
}
