// The Year (§3.1): Omens → Settlement Phase → Expedition Phase → Reckoning. The Settlement Phase is the
// only step that waits for players so far; the others resolve on their own until their milestones
// (Omens and Reckoning: 4, the Expedition Phase: 6) give them decisions.
import { fadeBlessings } from "./events.ts";
import { runSorties } from "./sortie.ts";
import { changeUpkeep } from "./change.ts";
import { createRng, type Rng } from "../../rng.ts";
import { namesTaken, rollRecruit } from "./generate.ts";
import { setRecruitsToWork, yearOfAssignments } from "./assign.ts";
import { caps } from "./combat/build.ts";
import type { House, Person, SovState } from "./state.ts";
import { built, completeProjects, hostPerks } from "./commons.ts";
import { completeWorks, income, produce, upkeepDue } from "./town.ts";
import { byPct, econ, econEach } from "./houses.ts";
import { wardYear, wardYields } from "./wards.ts";
import { fallen } from "./lifecycle.ts";
import { chosenCard, openGate, scheduleForced } from "./gate.ts";
import { muster, waiting } from "./expedition.ts";
import { home, lostClock } from "./journey.ts";
import { settleVote } from "./votes.ts";
import { resolveCrisis } from "./crisis.ts";
import { closeEvents, drawOmens } from "./omens.ts";
import { closeBargains, offerOmenBargains } from "./bargains.ts";
import { restock, settleAuctions } from "./market.ts";
import { unpack } from "./consumables.ts";
import { comeHome } from "./homecoming.ts";
import { foreshadow } from "./timeline.ts";
import { forHouses, TUNING } from "./tuning.ts";

/** A deep copy, so a rule never changes the state it was given (plain JSON, so this is exact). */
export const clone = <T>(value: T): T => JSON.parse(JSON.stringify(value)) as T;

export const campaignYears = (s: Pick<SovState, "opts">): number => TUNING.campaign.years[s.opts.length];
export const mandatoryYears = (s: Pick<SovState, "opts">): readonly number[] => TUNING.campaign.mandatoryYears[s.opts.length];
/** "Accord" with two or more Houses, "Unrest" solo (§3.3). */
export const trackName = (s: Pick<SovState, "houses">): "Accord" | "Unrest" => (s.houses.length === 1 ? "Unrest" : "Accord");

export function log(s: SovState, line: string): void {
  s.log.push(line);
  if (s.log.length > TUNING.logLines) s.log.splice(0, s.log.length - TUNING.logLines);
}

/** A line only House `house` reads (its House events, Q89). */
export function note(s: SovState, house: number, line: string): void {
  const notes = (s.notes[house] ??= []);
  notes.push(line);
  if (notes.length > TUNING.logLines) notes.splice(0, notes.length - TUNING.logLines);
}

/** Runs `fn` with the state's own RNG, then stores where the sequence got to. */
export function withRng<T>(s: SovState, fn: (rng: Rng) => T): T {
  const rng = createRng(s.rng);
  const out = fn(rng);
  s.rng = rng.seed();
  return out;
}

/** Opens Year `s.year`: Omens, then the Settlement Phase. */
export function openYear(s: SovState): void {
  s.phase = "omens";
  log(s, `Year ${s.year} of ${campaignYears(s)}.`);
  const due = mandatoryYears(s).filter((y) => y > s.year && y - s.year <= foreshadow(s));
  for (const y of due) log(s, `The timeline darkens: a mandatory expedition comes in Year ${y}.`);
  // Omens: the settlement event (perhaps a Crisis) and the House events (§8.8).
  drawOmens(s);
  offerOmenBargains(s);
  restock(s);
  openGate(s);
  scheduleForced(s);
  s.phase = "settlement";
  s.phaseMoves = 0;
  s.proposers = [];
  for (const h of s.houses) {
    h.sealed = false;
    delete h.promotions;
    delete h.offering;
    delete h.ordered;
  }
}

/** Everyone sealed: the Expedition Phase, the Reckoning, and the next Year (or the end). */
export function closeSettlement(s: SovState): void {
  // An open vote is settled with the votes cast; the rest abstain.
  settleVote(s);
  closeEvents(s);
  closeBargains(s);
  settleAuctions(s);
  // Offers left on the table lapse.
  s.deals = [];
  resolveCrisis(s);
  s.phase = "expedition";
  const card = chosenCard(s);
  delete s.gate;
  // §1.4, §6.13: with every House Fallen, a mandatory expedition has no one to send.
  if (mandatoryYears(s).includes(s.year) && s.houses.every((_, i) => fallen(s, i))) return endCampaign(s, false, `No House had anyone left to send in Year ${s.year}.`);
  if (card) muster(s, card);
  if (!waiting(s).length) closeExpedition(s);
}

/** The party is home (or never left): the Reckoning, unless a failed final assault ended the campaign. */
export function closeExpedition(s: SovState): void {
  const e = s.expedition;
  // Seats were offered and nobody could take one.
  if (e && !e.result && e.leader === undefined) home(s, "unanswered");
  unpack(s);
  comeHome(s);
  if (s.phase !== "over") runSorties(s);
  delete s.expedition;
  if (s.phase === "over") return;
  reckoning(s);
}

function payUpkeep(s: SovState, house: number, h: House): void {
  const { gold, grain } = upkeepDue(s, house);
  // §8.1: Grain runs out first (the Scions go Hungry), then Gold becomes Debt.
  const stock = h.stores.grain ?? 0;
  h.stores.grain = Math.max(0, stock - grain);
  if (h.gold >= gold) h.gold -= gold;
  else {
    h.debt += gold - h.gold;
    h.gold = 0;
  }
}

/**
 * §8.10 step 1, debts and interest: a debt grows by its House's interest (Debt-Ridden), then the Year's
 * Gold pays down what it can. Light-Fingered Servants take a share of every store.
 */
function settleDebts(h: House): void {
  if (h.debt > 0) h.debt += Math.ceil((h.debt * econ(h, "debtInterestPct")) / 100);
  const paid = Math.min(h.gold, h.debt);
  h.gold -= paid;
  h.debt -= paid;
  const loss = econ(h, "storesLossPct");
  if (loss) for (const [k, n] of Object.entries(h.stores)) h.stores[k as keyof typeof h.stores] = (n ?? 0) - Math.ceil(((n ?? 0) * loss) / 100);
}

/** §8.10, the parts that exist so far: income and tithe, upkeep, buildings, recovery, the tracks, arrivals. */
export function reckoning(s: SovState): void {
  s.phase = "reckoning";
  const H = s.houses.length;
  const scale = forHouses(TUNING.economy.incomeScale, H);
  // Recruits with nothing to do lend a hand at the producers for this Reckoning only (DECISIONS 8ae).
  const pitchedIn = setRecruitsToWork(s);
  produce(s);
  s.houses.forEach((h, i) => {
    // Deep Coffers and Poor Lands move the House's Gold income (§5.7).
    const gold = byPct(Math.round(TUNING.economy.income.gold * scale), econ(h, "incomePct"));
    const grain = Math.round(TUNING.economy.income.grain * scale);
    const titheGold = Math.round(gold * TUNING.economy.tithe);
    const titheGrain = Math.round(grain * TUNING.economy.tithe);
    s.commons.gold += titheGold;
    s.commons.stores.grain = (s.commons.stores.grain ?? 0) + titheGrain;
    h.gold += gold - titheGold;
    h.stores.grain = (h.stores.grain ?? 0) + grain - titheGrain;
    if (built(s, "great_market")) {
      const titheMarket = Math.round(TUNING.commons.marketGold * TUNING.economy.tithe);
      s.commons.gold += titheMarket;
      h.gold += TUNING.commons.marketGold - titheMarket;
    }
    // Traits that yield each Year (Forge-Born's Iron, Keepers of the Vigil's Essence…), tithed like any income.
    // A Ward's birth House's yields too, each trait once (DECISIONS 10w).
    for (const [m, n] of [...econEach(h, "yield."), ...wardYields(s, i).map((y) => [y.material, y.n] as const)]) {
      if (m === "gold") {
        const tithe = Math.round(n * TUNING.economy.tithe);
        s.commons.gold += tithe;
        h.gold += n - tithe;
      } else income(s, h, m, n);
    }
    payUpkeep(s, i, h);
    settleDebts(h);
  });
  completeWorks(s);
  completeProjects(s);
  hostPerks(s);
  // Injuries tick down, everyone recovers and grows by assignment, and MP refills (§8.3, §8.10).
  yearOfAssignments(s);
  for (const id of pitchedIn) delete s.assign[id];
  fadeBlessings(s);
  changeUpkeep(s);
  wardYear(s);
  lostClock(s);
  for (const p of s.people) p.mp = caps(s, p).mp;
  s.doom = Math.min(100, s.doom + TUNING.tracks.doomPerYear);
  arrivals(s);
  if (s.doom >= 100) return endCampaign(s, false, `The city was overwhelmed in Year ${s.year}.`);
  if (s.accord <= 0) return endCampaign(s, false, H === 1 ? `The people rose against their lords in Year ${s.year}.` : `The Houses turned on each other in Year ${s.year}.`);
  if (s.year >= campaignYears(s)) return endCampaign(s, true, `The kingdom endured ${s.year} Years.`);
  s.year += 1;
  openYear(s);
}

/** Recruit arrivals per House (§6.2); a full pool turns them away. */
function arrivals(s: SovState): void {
  // A Devastation turns the roads empty for a Year (§3.3).
  if (s.flags.includes("no_arrivals")) {
    s.flags = s.flags.filter((f) => f !== "no_arrivals");
    return log(s, "No one comes to the settlement this Year: the roads remember the Devastation.");
  }
  withRng(s, (rng) => {
    // Not logged: a House's recruit pool is its own business (§6.9 counts it among the secrets a Ward can leak).
    s.houses.forEach((_, i) => {
      const boosts = (built(s, "beacon") ? 1 : 0) + ((s.houses[i]!.buildings.hall_of_petitions ?? 0) >= 1 ? 1 : 0);
      const chance = forHouses(TUNING.houses.arrivalChance, s.houses.length) * (1 + (boosts * TUNING.commons.arrivalBoostPct) / 100);
      // Barren: arrivals only every other Year; Many-Branched Tree: a second chance every other Year (§5.7).
      const h = s.houses[i]!;
      const every = econ(h, "arrivalEvery");
      const extra = econ(h, "extraArrivalEvery");
      const tries = (every && s.year % every ? 0 : 1) + (extra && !(s.year % extra) ? 1 : 0);
      for (let n = 0; n < tries; n++) {
        if (rng.int(100) >= chance) continue;
        const pool = s.people.filter((p) => p.host === i && p.status === "recruit").length;
        if (pool >= TUNING.houses.recruitPoolCap + econ(h, "pool")) return;
        const p = rollRecruit(rng, s.nextId++, i, h, namesTaken(s));
        // The Bell of Saviours (a Commons project): now and then one of the Foretold answers it.
        if (built(s, "bell_of_saviours") && rng.int(100) < TUNING.commons.saviorPct * built(s, "bell_of_saviours")) foretell(p);
        s.people.push(p);
      }
    });
  });
}

/** One of the Foretold (the Bell of Saviours): a prodigy, every stat but Speed raised. */
export function foretell(p: Person): void {
  p.potential = "prodigy";
  p.foretold = true;
  for (let i = 0; i < 5; i++) p.base[i] = p.base[i]! + TUNING.commons.saviorStat;
  const [lo, hi] = TUNING.recruits.potential.prodigy.growth;
  for (let i = 0; i < 5; i++) p.growth[i] = Math.max(p.growth[i]!, Math.round((lo + hi) / 2));
}

export function endCampaign(s: SovState, won: boolean, reason: string): void {
  s.phase = "over";
  s.outcome = { won, reason };
  log(s, reason);
}
