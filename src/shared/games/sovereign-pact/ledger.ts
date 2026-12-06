// What a House's stores will gain and lose at the next Reckoning (§8.10), line by line, for the "Gold 42 (+8)"
// beside each resource and its breakdown on hover (Josh 2026-12-04). It reads the same numbers the Reckoning
// does (year.ts, town.ts); ledger.test.ts holds the two together. The Mine's rare finds are luck and not shown.
import { recruitsAtWork, workers } from "./assign.ts";
import { changeOf } from "./change.ts";
import { built } from "./commons.ts";
import { BUILDING_BY_ID, PROJECT_BY_ID } from "./content.ts";
import { byPct, econ, econEach } from "./houses.ts";
import type { SovState } from "./state.ts";
import { levelOf, produced, upkeepDue } from "./town.ts";
import { wardYields } from "./wards.ts";
import { forHouses, TUNING } from "./tuning.ts";

export interface LedgerLine {
  n: number;
  why: string;
}
/** By resource ("gold", "grain", …): each source and cost, in the order the Reckoning takes them. */
export type Ledger = Record<string, LedgerLine[]>;

const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

export function ledger(s: SovState, house: number): Ledger {
  const h = s.houses[house]!;
  const out: Ledger = {};
  const tithes: Record<string, number> = {};
  const add = (k: string, n: number, why: string) => {
    if (n) (out[k] ??= []).push({ n, why });
  };
  // Income the Commons tithes (§8.1); the tithes go on one line each at the end.
  const earn = (k: string, n: number, why: string) => {
    add(k, n, why);
    tithes[k] = (tithes[k] ?? 0) + Math.round(n * TUNING.economy.tithe);
  };
  const T = TUNING.town;
  const idle = [...recruitsAtWork(s, house).values()];
  for (const [id, level] of Object.entries(h.buildings)) {
    const def = BUILDING_BY_ID.get(id);
    if (!def?.produces || !level) continue;
    const hands = workers(s, house, id) + idle.filter((b) => b === id).length;
    earn(def.produces, produced(def.produces, level) + TUNING.assignments.work * hands, `${def.name}, level ${level}${hands ? `, ${plural(hands, "worker")}` : ""}`);
  }
  if (levelOf(h, "shrine") >= 1) earn("essence", T.shrineEssence, "Shrine");
  if (levelOf(h, "vault") >= 1) earn("gold", T.vaultGold[levelOf(h, "vault") - 1]!, `Vault, level ${levelOf(h, "vault")}`);
  if (levelOf(h, "vault") >= 2 && h.gold > 0) add("gold", Math.floor((h.gold * T.vaultInterestPct) / 100), "Vault interest");
  const scale = forHouses(TUNING.economy.incomeScale, s.houses.length);
  const gold = byPct(Math.round(TUNING.economy.income.gold * scale), econ(h, "incomePct"));
  earn("gold", gold, econ(h, "incomePct") ? "The House's lands and rents, with its traits" : "The House's lands and rents");
  earn("grain", Math.round(TUNING.economy.income.grain * scale), "The House's fields");
  if (built(s, "great_market")) earn("gold", TUNING.commons.marketGold, "The Great Market");
  for (const [k, n] of econEach(h, "yield.")) earn(k, n, "The House's traits");
  for (const y of wardYields(s, house)) earn(y.material, y.n, `Your Wards' ${y.name}`);
  for (const [k, n] of Object.entries(tithes)) add(k, -n, "The Commons' tithe");
  // Upkeep (§8.1), counted as upkeepDue counts it.
  const due = upkeepDue(s, house);
  const mine = s.people.filter((p) => p.host === house && p.status !== "lost");
  const count = (status: string) => mine.filter((p) => p.status === status).length;
  const scions = [count("scion") && plural(count("scion"), "Scion"), count("retired") && `${count("retired")} Retired`].filter(Boolean).join(", ");
  const all = [scions, count("recruit") && plural(count("recruit"), "recruit")].filter(Boolean).join(", ");
  add("gold", -due.gold, `Upkeep for ${scions}`);
  add("grain", -due.grain, `Upkeep for ${all}`);
  // A debt grows by its interest, then the Year's Gold pays down what it can.
  if (h.debt > 0) {
    const owed = h.debt + Math.ceil((h.debt * econ(h, "debtInterestPct")) / 100);
    const left = h.gold + (out.gold ?? []).reduce((a, l) => a + l.n, 0);
    if (left > 0) add("gold", -Math.min(left, owed), "Paying down Debt");
  }
  const loss = econ(h, "storesLossPct");
  if (loss)
    for (const k of new Set([...Object.keys(h.stores), ...Object.keys(out)].filter((k) => k !== "gold"))) {
      const after = (h.stores[k] ?? 0) + (out[k] ?? []).reduce((a, l) => a + l.n, 0);
      if (after > 0) add(k, -Math.ceil((after * loss) / 100), `Stores lost, ${loss}% a Year`);
    }
  // A Commons project this House hosts pays its district.
  for (const [id, host] of Object.entries(s.commons.hosts ?? {})) {
    const def = PROJECT_BY_ID.get(id);
    if (host !== house || !def?.host || !built(s, id)) continue;
    for (const [k, n] of Object.entries(def.host.resources ?? {})) add(k, n ?? 0, `Hosting the ${def.name}`);
  }
  // The Changed eat what their Change asks (change.ts), if the stores hold it.
  for (const p of mine) {
    const need = changeOf(p)?.upkeep;
    if (need) for (const [k, n] of Object.entries(need)) add(k, -(n ?? 0), `${p.name}'s ${changeOf(p)!.name}`);
  }
  return out;
}

/** A resource's net change at the Reckoning: never below what is held, since stores stop at nothing. */
export function netOf(lines: LedgerLine[] | undefined, held: number): number {
  return Math.max(-held, (lines ?? []).reduce((a, l) => a + l.n, 0));
}
