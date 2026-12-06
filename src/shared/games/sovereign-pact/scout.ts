// Seeing to the end of the road (Josh 2026-12-06: "scout the boss of a particular expedition and maybe some stuff he
// likes to use so you can prep better"; he chose the Rift Observatory for it): once the Commons builds the Observatory,
// the boss at the end of every card the Rift Gate offers is fixed at the Gate's opening, and every House sees who it
// is, how it fights and what it fears.
import { BOSS_BY_ID, BOSSES } from "./content.ts";
import type { ExpeditionCard, SovState } from "./state.ts";
import { TUNING } from "./tuning.ts";
import { withRng } from "./year.ts";

/** The boss a card ends in: its own, else one of its pool's (not the arc's) nearest its level, if any. */
export function bossOfCard(s: SovState, card: ExpeditionCard): string | undefined {
  if (card.boss) return card.boss;
  const near = (b: (typeof BOSSES)[number]) => (card.level < b.levels[0] ? b.levels[0] - card.level : Math.max(0, card.level - b.levels[1]));
  // A slain boss stays dead (Josh, 2026-11-02): one that fled may be met again.
  const fits = BOSSES.filter((b) => b.pool === card.pool && !b.tags.includes("arc") && !b.tags.includes("arcana") && !b.tags.includes("idol") && !b.id.match(/_(risen|ascendant|final)$/) && !s.bestiary.kills[b.id] && near(b) <= TUNING.journey.bossReach);
  if (!fits.length) return undefined;
  const best = Math.min(...fits.map(near));
  return withRng(s, (rng) => rng.pick(fits.filter((b) => near(b) === best)).id);
}

/** Fixes the boss at the end of every card the Gate offers, so what is seen now is what is met. */
export function fixBosses(s: SovState): void {
  const gate = s.gate;
  if (gate?.cards.length) gate.bosses ??= gate.cards.map((c) => bossOfCard(s, c) ?? null);
}

/** What the Observatory shows of a boss: its name, its ways and its weakness. */
export interface ScoutReport {
  id: string;
  name: string;
  /** The elements its blows and spells carry. */
  elements: string[];
  /** The ailments it lays on the party, by status id. */
  inflicts: string[];
  /** Its own abilities, by name. */
  abilities: string[];
  /** Elements that hurt it more (negative affinity) or less. */
  weak: string[];
  resists: string[];
  /** Statuses it shrugs off, by id. */
  immune: string[];
  pattern: string;
  weakness: string;
}

const title = (id: string) => id.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

export function scoutReport(boss: string): ScoutReport | null {
  const b = BOSS_BY_ID.get(boss);
  if (!b) return null;
  const abilities = b.abilities;
  const uniq = (xs: string[]) => [...new Set(xs)];
  return {
    id: b.id,
    name: b.name,
    elements: uniq(abilities.flatMap((a) => (a.element ? [title(a.element)] : []))),
    inflicts: uniq(abilities.flatMap((a) => (a.side === "ally" ? [] : (a.statuses ?? []).map((x) => x.id)))),
    abilities: uniq(abilities.map((a) => title(a.id))),
    weak: Object.entries(b.affinity ?? {}).filter(([, v]) => (v ?? 0) < 0).map(([k]) => title(k)),
    resists: Object.entries(b.affinity ?? {}).filter(([, v]) => (v ?? 0) > 0).map(([k]) => title(k)),
    immune: b.immune ?? [],
    pattern: b.bestiary.pattern,
    weakness: b.bestiary.weakness,
  };
}
