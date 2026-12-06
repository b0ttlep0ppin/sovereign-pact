// What one seat may see (§4.2, §15.7). This is the only place hidden information is filtered: exact
// Ascendancy and its categories, the Ambition, another House's Treasury, Stores and recruit pool, a
// recruit's unrevealed potential, Ward Loyalty, and Pact marks (which no House ever sees, §14.7a).
import { ledger, type Ledger } from "./ledger.ts";
import { recruitsAtWork } from "./assign.ts";
import type { PlayerId } from "../../game.ts";
import type { Replay } from "./combat/replay.ts";
import { dealsFor } from "./deals.ts";
import { eachScion, foresee, heldBy, offered, secretEvent } from "./events.ts";
import { fightView, type FightView } from "./fight.ts";
import { canSell, marketFor, priceFor, sellPrice } from "./market.ts";
import { cannotDrawTarot, cannotDrinkDraught, consumablePrice, forSale, packRoom } from "./consumables.ts";
import { eventsFor } from "./omens.ts";
import { fallen } from "./lifecycle.ts";
import { timelineFor } from "./timeline.ts";
import { ascendancy, categories, standing } from "./score.ts";
import type {
  Expedition,
  Ambition,
  Assignment,
  ChronicleEntry,
  Deal,
  Element,
  Emblem,
  GearSlot,
  House,
  Injury,
  Item,
  JobId,
  Lot,
  Offering,
  Person,
  PersonStatus,
  OmenTold,
  Phase,
  Score,
  Six,
  SovState,
  StandingTier,
  Stores,
} from "./state.ts";
import { kitOf, type Kit } from "./outfit.ts";
import { BUILDINGS, PROJECTS, TRIP_EVENT_BY_ID } from "./content.ts";
import { built, projectCost, stillNeeded } from "./commons.ts";
import { cannotLay, OFFERINGS } from "./altar.ts";
import { cannotOrder, orderCost } from "./orders.ts";
import { scoutReport, type ScoutReport } from "./scout.ts";
import { buildCost, cannotBuild, levelOf } from "./town.ts";
import { cannotLevy, cannotPropose, owed } from "./votes.ts";
import { cannotAskCommons, commonsCrisisGift, crisisRoom } from "./crisis.ts";
import { cannotOpen } from "./satchel.ts";
import { able, seatsOf, share, sideRoom } from "./expedition.ts";
import { satchelHere } from "./split.ts";
import { ceremonies } from "./promotion.ts";
import { cureOf, mends } from "./cures.ts";
import { stash } from "./items.ts";
import { sheetOf, type ScionSheet } from "./sheet.ts";
import { shownStats } from "./stats.ts";
import { TUNING } from "./tuning.ts";
import { campaignYears, mandatoryYears, trackName } from "./year.ts";

/** Another House as everyone sees it. */
export interface PublicHouse {
  index: number;
  name: string;
  motto: string;
  colors: [string, string];
  emblem: Emblem;
  seat: string;
  element: Element | null;
  /** The House's chosen Settlement theme (§5.9): a music track id, or "" until one is chosen. */
  theme: string;
  traits: string[];
  buildings: House["buildings"];
  /** Buildings going up this Year: scaffolding on the Town Map is public. */
  works: string[];
  /** Ground cleared into plots, in the order cleared (plots.ts): public, as the district is. */
  cleared: number[];
  chronicle: ChronicleEntry[];
  standing: StandingTier;
  /** No Scions, recruits or Retired left (§6.13): its district goes dark. */
  fallen: boolean;
  /** Pact marks (§14.7a): hidden from everyone, the House too, until the campaign is over. */
  pactMarks?: number;
  sealed: boolean;
}

/** What only the House itself sees. */
export interface PrivateHouse {
  ambition: Ambition;
  score: Score;
  ascendancy: number;
  gold: number;
  debt: number;
  stores: Stores;
  /** What each resource gains and loses at the next Reckoning, line by line (ledger.ts). */
  ledger: Ledger;
  /** Consumables held at home (§13.7). */
  consumables: Partial<Record<string, number>>;
  /** The consumables this House can buy now, at its price (§13.7). */
  shop: { id: string; price: number }[];
  /** What the shops would pay for each item in its stash, by item id (null: there is no market to sell in). */
  sells: Record<number, number> | null;
  /** Each building it could raise: the next level, what it costs (null at the top), and why it cannot, if so (§8.2). */
  builds: { id: string; level: number; cost: Partial<Record<string, number>> | null; why: string | null; orders: { id: string; why: string | null; cost: Partial<Record<string, number>> }[]; /** Its order for this Year is given. */ ordered?: true }[];
  /** The Commons' projects open now: the next level, what it still needs, and why this House cannot propose spending on it, if so (§8.5, §8.1). */
  projects: { id: string; level: number; need: Partial<Record<string, number>>; propose: string | null }[];
  /** Why this House cannot move a levy now (the Commons Council), or null. */
  levy: string | null;
  /** The Altar of Offerings, once it stands: this Year's offering, and each one with why it cannot be laid. */
  altar: { laid: Offering | null; offers: { gift: Offering; why: string | null }[] } | null;
  /** Promotions this Year (§6.5): what one costs, and how many ceremonies are left. */
  /** Ceremonies left this Year; missing when there is no limit. */
  promotion: { gold: number; left?: number };
  /** Cure items in the stash and whom each can mend, with the injuries it mends (§9.8). */
  cures: { item: number; person: number; injuries: string[] }[];
  /** Scions who may draw a new Tarot, or drink a Passive Draught, from what the House holds (§13.7). */
  tarot: number[];
  draught: number[];
  /** The Scriptorium's level: how much of a recruit shows (§6.4). */
  insight: number;
  /** This House's own Crisis pledge, and whether it gave in to the temptation. */
  /** What the House must answer before it may seal: a vote or a town event (Josh 2026-11-03). */
  owed: string | null;
  /**
   * The expedition's seats this House can expect on the card it voted for (else the one leading), against the
   * Scions it could field (Josh 2026-12-06: "a reminder to check there are enough scions to deploy"). Null with no card.
   */
  seatShare: { seats: number; able: number; sortie: number } | null;
  /** `room`: how much more of each needed resource this House may pledge (its pledge and the Commons' gift count; no other House's). */
  crisis: { pledge: Partial<Record<string, number>>; tempted: boolean; ask: string | null; gift: Partial<Record<string, number>>; room: Partial<Record<string, number>> } | null;
  /** This House's Year assignments, by person id (§8.3). */
  assign: Record<number, Assignment>;
  /** Recruits with no assignment who will work a producer on their own this Year: person id -> building (DECISIONS 8ae). */
  atWork: Record<number, string>;
  /** What happened at home: this House's own events and their outcomes (Q89), newest last. */
  notes: string[];
  /** Dark Bargains offered to this House and not yet answered, by content id (§14.7a). */
  bargains: string[];
  /** The element that hates the House, if it took Elemental Bane (§5.7). */
  bane: Element | null;
  /** At founding: the two Ambitions dealt, to keep one (§5.1 step 7). */
  dealt: [Ambition, Ambition] | null;
}

/**
 * A person as the viewer sees them. Everyone sees Scions and the Retired (they fight side by side);
 * recruits show only to their own House, and only as far as its Insight reaches (§6.4).
 */
export interface PersonView {
  /** A Ward's Loyalty, for its host with Insight 3 only (§6.9). */
  loyalty?: number;
  id: number;
  status: PersonStatus;
  house: number;
  host: number;
  name: string;
  sex: "f" | "m";
  look: string[];
  age: number;
  level: number;
  job: JobId | null;
  /** Their place in the formation, if their House set one (§10.12). */
  post?: [col: number, row: number];
  traits: string[];
  injuries: Injury[];
  /** Pools follow from the stats, so a recruit's show from Insight 1, like its stats. */
  sanity?: number;
  mp?: number;
  /** On an expedition, once hurt: HP now and at full. */
  hp?: [now: number, max: number];
  /** Insight 1+ for recruits. */
  base?: Six;
  /**
   * The stats as a battle reads them (Job, traits, Tarot, House, injuries, gear; passives for the viewer's
   * own), with the lines that explain each; shown wherever every trait and the Tarot are (stats.ts).
   */
  stats?: Six;
  statFrom?: string[][];
  /** Elemental affinity in ELEMENTS order, with what made it; beside `stats`. */
  aff?: number[];
  affFrom?: string[][];
  potential?: Person["potential"];
  /** One of the Foretold (the Bell of Saviours): shown to their own House. */
  foretold?: true;
  /** Insight 2+ for recruits; always for the viewer's own Scions. */
  growth?: Six;
  /** Face-up once promoted (§6.5); Insight 3 for recruits. */
  tarot?: string;
  /** The Change they have undergone (§9.6), for all to see; never the body it replaced. */
  change?: string;
  /** Worn items by slot (ids into `SovView.items`); Scions and the Retired only. */
  gear?: Partial<Record<GearSlot, number>>;
  /** Jobs, JP, abilities, passives and the gear that fits: the host House's own Scions and Retired only. */
  kit?: Kit;
  /** The numbers a battle starts them from (sheet.ts): beside `kit`. */
  sheet?: ScionSheet;
}

/** A volunteer in the opening draft, as much as the viewer's Insight shows (§6.4). */
export interface VolunteerView {
  id: number;
  name: string;
  sex: Person["sex"];
  age: number;
  base?: Person["base"];
  /** As on PersonView, once the Tarot shows (Insight 3). */
  stats?: Person["base"];
  statFrom?: string[][];
  aff?: number[];
  affFrom?: string[][];
  potential?: Person["potential"];
  growth?: Person["growth"];
  /** Only as many as the viewer's Insight shows: one below level 2. */
  traits: string[];
  tarot?: string;
}

export interface SovView {
  /** The viewer's House, or null for a spectator. */
  me: number | null;
  /** The opening recruit draft: the volunteers left, the pick order, and how many picks are made. */
  muster: { pool: VolunteerView[]; order: number[]; at: number } | null;
  year: number;
  years: number;
  mandatoryYears: readonly number[];
  phase: Phase;
  display: SovState["opts"]["display"];
  track: "Accord" | "Unrest";
  accord: number;
  doom: number;
  commons: SovState["commons"];
  /** This Year's Crisis: its Need is public, every pledge private (§3.5). */
  /** The Crisis: its Need, and what the Commons gave it by vote (public). */
  crisis: { id: string; need: Partial<Record<string, number>>; commons?: Partial<Record<string, number>> } | null;
  /** This Year's shop stock and House lots; the viewer's own bids only (§13.4a); `cost` is a shop lot's price to the viewer. */
  market: (Lot & { cost?: number })[];
  /** Deals the viewer may see: its own, those offered to it, and public ones. */
  deals: Deal[];
  /**
   * The Rift Gate's cards this Year and the Houses' votes; `scouted`, each card's boss and its ways once the Rift
   * Observatory stands (scout.ts).
   */
  gate: (Omit<NonNullable<SovState["gate"]>, "bosses"> & { scouted?: (ScoutReport | null)[] }) | null;
  /** The Year's party: seats, who each House fielded, the Leader vote (all open); of the chain, only the nodes passed and its length. */
  expedition: ExpeditionView | null;
  /** Town events waiting on choices; a secret one shows others' choices only as made (-1) or not. */
  events: ReturnType<typeof eventsFor>;
  /** What this Year's and last Year's town events did: another House's own events not at all, and of the rest only what the viewer may read. */
  omens: OmenTold[];
  /** The open vote, cast in the open (§8.1). */
  vote: SovState["vote"] | null;
  /** Hidden entries show only their Year, unless a Watchtower or the Observatory reveals them. */
  timeline: { year: number; id: string; house?: number }[];
  houses: PublicHouse[];
  mine: PrivateHouse | null;
  people: PersonView[];
  /** Items the viewer may see: everything a visible person wears, and their own House's stash. */
  items: Item[];
  log: string[];
  outcome: SovState["outcome"] | null;
  /** The bestiary: kills by enemy and the slain quarries, open to every House (§14.3). */
  bestiary: SovState["bestiary"];
  /** What the viewer's House may open from the satchel now (§13.7), and on whom when it needs a Scion named. */
  opens: { id: string; people: number[] | null }[];
  /** The battles the last move fought, to play back (§15.5); `key` tells a new one from one already seen. */
  battles: (Replay & { key: string })[];
  /** The last expedition's account, open to every House like the log (homecoming.ts). */
  homecoming: SovState["homecoming"] | null;
}

function publicHouse(s: SovState, h: House, index: number): PublicHouse {
  return {
    index,
    name: h.name,
    motto: h.motto,
    colors: h.colors,
    emblem: h.emblem,
    seat: h.seat,
    element: h.element,
    theme: h.theme,
    traits: h.traits,
    buildings: h.buildings,
    works: h.works,
    cleared: h.cleared ?? [],
    chronicle: h.chronicle,
    standing: standing(s, index),
    fallen: fallen(s, index),
    sealed: h.sealed,
    ...(s.phase === "over" ? { pactMarks: h.pactMarks } : {}),
  };
}

function personView(p: Person, viewer: number | null, insight: number): PersonView | null {
  const own = viewer !== null && p.host === viewer;
  if (p.status === "recruit" && !own) return null;
  const v: PersonView = {
    id: p.id,
    status: p.status,
    house: p.house,
    host: p.host,
    name: p.name,
    sex: p.sex,
    look: p.look,
    age: p.age,
    level: p.level,
    job: p.job,
    // Insight 0 shows one trait (§6.4); a Scion shows them all.
    traits: p.status === "recruit" && insight < 2 ? p.traits.slice(0, 1) : p.traits,
    injuries: p.injuries,
  };
  if (p.change) v.change = p.change.id;
  if (p.post) v.post = p.post;
  if (own && p.foretold) v.foretold = true;
  if (p.status !== "recruit" || insight >= 1) {
    v.sanity = p.sanity;
    v.mp = p.mp;
  }
  // A host with Insight 3 reads its Wards' Loyalty (§6.9); no one else does.
  if (own && insight >= 3 && p.loyalty !== undefined) v.loyalty = p.loyalty;
  if (p.status !== "recruit") {
    v.base = p.base;
    v.tarot = p.tarot;
    v.gear = p.gear;
    if (own) v.growth = p.growth;
    return v;
  }
  if (insight >= 1) {
    v.base = p.base;
    v.potential = p.potential;
  }
  if (insight >= 2) v.growth = p.growth;
  if (insight >= 3) v.tarot = p.tarot;
  return v;
}

/** A volunteer as the viewer's Insight shows them (§6.4), the same as the House's own recruits (Q94). */
function volunteerView(s: SovState, p: Person, insight: number): VolunteerView {
  const v: VolunteerView = { id: p.id, name: p.name, sex: p.sex, age: p.age, traits: insight >= 2 ? p.traits : p.traits.slice(0, 1) };
  if (insight >= 1) Object.assign(v, { base: p.base, potential: p.potential });
  if (insight >= 2) v.growth = p.growth;
  if (insight >= 3) {
    v.tarot = p.tarot;
    const shown = shownStats(s, p, true);
    Object.assign(v, { stats: shown.stats, statFrom: shown.from, aff: shown.aff, affFrom: shown.affFrom });
  }
  return v;
}

export function view(s: SovState, playerId: PlayerId): SovView {
  const seat = s.players.indexOf(playerId);
  const me = seat >= 0 && seat < s.houses.length ? seat : null;
  const own = me === null ? null : s.houses[me]!;
  const insight = own?.buildings.scriptorium ?? 0;
  const people = s.people.flatMap((p) => {
    const v = personView(p, me, insight);
    if (v && me !== null && p.host === me && (p.status === "scion" || p.status === "retired")) Object.assign(v, { kit: kitOf(s, me, p), sheet: sheetOf(s, p) });
    // Stats with every bonus applied, where the viewer sees every trait and the Tarot (a recruit at Insight 3).
    if (v?.base && (p.status !== "recruit" || insight >= 3)) {
      const shown = shownStats(s, p, me !== null && p.host === me);
      Object.assign(v, { stats: shown.stats, statFrom: shown.from, aff: shown.aff, affFrom: shown.affFrom });
    }
    // On the road, HP lost in battle stays lost until mended; everyone sees it, as they see Sanity and MP.
    // The cap is the one the last battle or event measured, so the view need not build the Scion.
    const c = s.expedition?.carry[p.id];
    if (v && c?.hurt && c.hpMax) v.hp = [Math.max(1, c.hpMax - c.hurt), c.hpMax];
    return v ?? [];
  });
  const worn = new Set(people.flatMap((p) => Object.values(p.gear ?? {})));
  const wornByAnyone = new Set(s.people.flatMap((p) => Object.values(p.gear)));
  return {
    me,
    year: s.year,
    years: campaignYears(s),
    mandatoryYears: mandatoryYears(s),
    phase: s.phase,
    display: s.opts.display,
    track: trackName(s),
    accord: s.accord,
    doom: s.doom,
    commons: s.commons,
    vote: s.vote ?? null,
    events: eventsFor(s, me),
    omens: (s.omensTold ?? []).filter((o) => o.house === undefined || o.house === me).map((o) => ({ ...o, lines: o.lines.filter((l) => l.open || l.of === me) })),
    // The Gate's cards and votes are open: the Houses argue over them in public (§9.1).
    gate: s.gate ? gateView(s, s.gate) : null,
    // §9.3: the chain's shape is unknown until walked.
    expedition: s.expedition ? expeditionView(s, s.expedition, me) : null,
    muster: s.muster
      ? {
          pool: s.muster.pool.map((p) => volunteerView(s, p, Math.max(insight, TUNING.founding.musterInsight))),
          order: s.muster.order,
          at: s.muster.at,
        }
      : null,
    opens: me === null ? [] : opensFor(s, me),
    deals: dealsFor(s, me),
    // A shop lot's price to the viewer (its discount, §5.7); sealed lots show their reserve.
    market: marketFor(s, me).map((l) => (me !== null && l.shop !== null && !l.auction ? { ...l, cost: priceFor(s, me, l) } : l)),
    crisis: s.crisis ? { id: s.crisis.id, need: s.crisis.need, ...(s.crisis.commons ? { commons: s.crisis.commons } : {}) } : null,
    timeline: timelineFor(s, me),
    houses: s.houses.map((h, i) => publicHouse(s, h, i)),
    mine:
      me === null || !own
        ? null
        : {
            ambition: own.ambition,
            score: categories(s, me),
            ascendancy: ascendancy(s, me),
            gold: own.gold,
            debt: own.debt,
            stores: own.stores,
            ledger: ledger(s, me),
            consumables: own.consumables ?? {},
            shop: forSale(s, me).map((d) => ({ id: d.id, price: consumablePrice(s, me, d) })),
            sells: canSell(s) ? Object.fromEntries(stash(s, me).map((i) => [i.id, sellPrice(s, i)])) : null,
            builds: BUILDINGS.map((b) => {
              const level = levelOf(own, b.id) + 1;
              // A Year order's own Scion check waits for the Scion: here, only what the House can give at all.
              const orders = (b.orders ?? []).filter((o) => (own.buildings[b.id] ?? 0) >= o.level).map((o) => ({ id: o.id, why: cannotOrder(s, me, b.id, o.id, o.person ? -1 : undefined), cost: orderCost(s, me, o) }));
              return { id: b.id, level, cost: buildCost(b.id, level, own), why: own.works.includes(b.id) ? null : cannotBuild(s, me, b.id), orders: orders.map((o) => ({ ...o, why: o.why === "Choose one of your own Scions." ? null : o.why })), ...(own.ordered?.includes(b.id) ? { ordered: true as const } : {}) };
            }),
            projects: PROJECTS.filter((x) => projectCost(s, x.id)).map((x) => ({
              id: x.id,
              level: built(s, x.id) + 1,
              need: stillNeeded(s, x.id),
              propose: s.proposers.includes(me) ? "You have made your proposal for this Year." : cannotPropose(s, x.id),
            })),
            levy: s.proposers.includes(me) ? "You have made your proposal for this Year." : cannotLevy(s),
            altar: built(s, "altar_of_offerings") ? { laid: own.offering ?? null, offers: OFFERINGS.map((gift) => ({ gift, why: cannotLay(s, me, gift) })) } : null,
            promotion: { gold: TUNING.promotion.gold, left: TUNING.promotion.unlimited ? undefined : Math.max(0, ceremonies(s, me) - (own.promotions ?? 0)) },
            cures: stash(s, me).flatMap((it) =>
              cureOf(it)
                ? s.people.filter((p) => p.host === me && p.status !== "lost" && mends(it, p).length).map((p) => ({ item: it.id, person: p.id, injuries: mends(it, p) }))
                : [],
            ),
            tarot: s.people.filter((p) => !cannotDrawTarot(s, me, p.id)).map((p) => p.id),
            draught: s.people.filter((p) => !cannotDrinkDraught(s, me, p.id)).map((p) => p.id),
            insight,
            owed: owed(s, me),
            seatShare: seatShare(s, me),
            crisis: s.crisis ? { pledge: s.crisis.pledges[me]!, tempted: s.crisis.tempted[me]!, ask: cannotAskCommons(s), gift: commonsCrisisGift(s), room: Object.fromEntries(Object.keys(s.crisis.need).map((k) => [k, crisisRoom(s, me, k)])) } : null,
            notes: s.notes[me] ?? [],
            // Dark Bargains offered to this House alone (§14.7a).
            bargains: s.bargains.pending.filter((b) => b.house === me).map((b) => b.id),
            bane: own.bane ?? null,
            dealt: own.dealt ?? null,
            assign: Object.fromEntries(s.people.filter((p) => p.host === me && s.assign[p.id]).map((p) => [p.id, s.assign[p.id]!])),
            atWork: Object.fromEntries(recruitsAtWork(s, me)),
          },
    people,
    items: s.items.filter((i) => worn.has(i.id) || (me !== null && i.house === me && !wornByAnyone.has(i.id))),
    log: s.log,
    outcome: s.outcome ?? null,
    // The bestiary opens for every House (§14.3).
    bestiary: s.bestiary,
    // Every House watches every battle, Sorties too: the log already tells them all.
    battles: (s.battles ?? []).map((b, i) => ({ ...b, key: `${s.year}:${b.seed}:${i}` })),
    homecoming: s.homecoming ?? null,
  };
}

/**
 * The expedition as everyone sees it: only the nodes passed, the chain's length, and the haul drafted
 * blind, its items' properties hidden until identified (§13.4: Identify comes with the Scriptorium).
 */
/** Each kind in the satchel the House may open now: alone, or naming one of the Scions it may go to. */
function opensFor(s: SovState, me: number): SovView["opens"] {
  const ids = [...new Set((s.expedition ? satchelHere(s.expedition) : []).map((x) => x.id))];
  return ids.flatMap((id): SovView["opens"] => {
    if (!cannotOpen(s, me, { id })) return [{ id, people: null }];
    const people = s.people.filter((p) => !cannotOpen(s, me, { id, person: p.id })).map((p) => p.id);
    return people.length ? [{ id, people }] : [];
  });
}

export type ExpeditionView = Omit<Expedition, "fight"> & {
  length: number;
  fight: FightView | null;
  /** For the event waiting: who each option falls on if nobody is named (null: the party, a House, or chance). */
  ahead?: (number | null)[];
  /** For the event waiting: which of each option's rule alternatives (`a|b`) takes hold now, for its tags. */
  held?: (number | null)[];
  /** The event's options no one in the party can take (an `only` option with nobody fitting), by index. */
  closed?: number[];
  /** While this House has not fielded: the satchel slots it may pack for each number of Scions it fields (§9.10). */
  packRoom?: number[];
  /** On a 2×4 card while this House has not fielded: each party's satchel slots it may pack for each number of its Scions in that party, and the room the other Houses leave in each party. */
  parties?: { packRoom: [number[], number[]]; room: [number, number] };
};

function expeditionView(s: SovState, e: Expedition, me: number | null): ExpeditionView {
  const rest: Omit<Expedition, "fight"> = { ...e };
  delete (rest as Expedition).fight;
  const v: ExpeditionView = { ...rest, chain: e.chain.slice(0, e.at), length: e.chain.length, fight: fightView(s, me) };
  // A 2×4 card's other party's way shows only as far as it has walked.
  if (e.split) v.split = { ...e.split, chains: e.split.chains.map((c, i) => c.slice(0, e.split!.at[i])) as typeof e.split.chains };
  // Each party carries its own satchel until they meet.
  if (e.satchel && e.split && !e.split.united) v.satchel = satchelHere(e);
  // A secret event's picks stay hidden until all are in (§9.4): another House's shows only as chosen (-2).
  if (e.event && secretEvent(e.event.id)) v.event = { ...e.event, votes: e.event.votes.map((x, h) => (x === null || x === -1 || h === me ? x : -2)) };
  if (e.event && !secretEvent(e.event.id) && !eachScion(e.event.id)) v.ahead = TRIP_EVENT_BY_ID.get(e.event.id)!.options.map((o) => foresee(s, o.rule));
  if (e.event && !secretEvent(e.event.id) && !eachScion(e.event.id)) v.held = TRIP_EVENT_BY_ID.get(e.event.id)!.options.map((o) => heldBy(s, o.rule));
  if (e.event) {
    const closed = TRIP_EVENT_BY_ID.get(e.event.id)!.options.flatMap((o, i) => (offered(s, o) ? [] : [i]));
    if (closed.length) v.closed = closed;
  }
  // What an event did: wounds, deaths and the haul for all; Sanity, XP, a House's stores for their own House.
  if (e.told) v.told = { ...e.told, parts: e.told.parts.map((p) => ({ ...p, lines: p.lines.filter((l) => l.open || l.of === me) })) };
  const blind = (i: Item): Item => {
    const seen = { ...i };
    delete seen.props;
    return seen;
  };
  if (me !== null && e.party[me] === null) {
    const upTo = (side?: 0 | 1) => Array.from({ length: (e.seats[me] ?? 0) + 1 }, (_, n) => packRoom(s, me, n, side));
    v.packRoom = upTo();
    if (e.card.size === "2x4") v.parties = { packRoom: [upTo(0), upTo(1)], room: sideRoom(s, me) };
  }
  if (e.haul) v.haul = { ...e.haul, items: e.haul.items.map(blind) };
  if (e.pool) v.pool = e.pool.map((x) => (x.item ? { ...x, item: blind(x.item) } : x));
  return v;
}

/** The Gate as the Houses see it: each card's boss and its ways once the Rift Observatory stands (scout.ts). */
function gateView(s: SovState, gate: NonNullable<SovState["gate"]>): NonNullable<SovView["gate"]> {
  const { bosses, ...open } = gate;
  return built(s, "rift_observatory") > 0 && bosses ? { ...open, scouted: bosses.map((b) => (b ? scoutReport(b) : null)) } : open;
}

/** The seats House `me` may expect at the coming muster, and the Scions it has to fill them (see `seatShare` above). */
function seatShare(s: SovState, me: number): PrivateHouse["seatShare"] {
  const gate = s.gate;
  if (s.phase !== "settlement" || !gate?.cards.length) return null;
  const tally = gate.cards.map((_, i) => gate.votes.filter((v) => v === i).length);
  const card = gate.cards[gate.votes[me] ?? tally.indexOf(Math.max(...tally))] ?? gate.cards[0]!;
  const seats = share(s, seatsOf(card), s.houses.map((_, i) => i), () => Infinity)[me] ?? 0;
  const sortie = s.people.filter((p) => p.host === me && p.status === "scion" && s.assign[p.id]?.to === "sortie").length;
  return { seats, able: able(s, me).length, sortie };
}
