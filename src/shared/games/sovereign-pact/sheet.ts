// A Scion's battle numbers, worked out in town for their own House (Josh 2026-12-02: "additional 'extra
// stats' page subtab for token, with max hp, accuracy, crit, evasion, etc, sanity max, durability values,
// max damage"). They are the numbers a battle starts from, built the way an expedition builds the Scion:
// Job, traits, Tarot, injuries, passives, gear, the Commons and the House's offerings. Statuses, ranks and
// the foe's own evasion, armor and affinity come on top in the fight.
import { offeringMods } from "./altar.ts";
import { scionCombatant } from "./combat/build.ts";
import { ATTACK } from "./combat/battle.ts";
import { baseDamage, offHandPct, spreadOf } from "./combat/damage.ts";
import { commonsMods } from "./commons.ts";
import { gearTotals } from "./items.ts";
import type { Location, Person, SovState } from "./state.ts";
import { TUNING } from "./tuning.ts";

const C = TUNING.combat;

export interface ScionSheet {
  hp: number;
  mp: number;
  sanity: number;
  speed: number;
  /** Physical accuracy % before the foe's evasion: the weapon's, Guile's, gear's and drills'. */
  accuracy: number;
  /** A spell's chance to land, from Sagacity. */
  spellAccuracy: number;
  evasion: number;
  /** Crit chance %, and how hard a crit lands (×). */
  crit: number;
  critMult: number;
  /** An Attack's damage before the foe's armor and affinity, plain and as a crit; the off hand's too. */
  attack: number;
  attackCrit: number;
  /** How far, %, either way one blow may stray from `attack` (Josh 2026-12-06). */
  attackSpread: number;
  offHand?: number;
  /** Chance % to block a physical blow, and the armor that takes from each one. */
  guard: number;
  defense: number;
  /** Chance % to strike back at a melee blow that lands. */
  counter: number;
  /** Resistance % to physical and mental ailments. */
  resist: { physical: number; mental: number };
  dur: Record<Location, number>;
}

/** The sheet for a Scion as an expedition would build them, whole and rested. */
export function sheetOf(s: SovState, p: Person): ScionSheet {
  const commons = { ...commonsMods(s) };
  for (const [k, v] of Object.entries(offeringMods(s, p.host))) commons[k] = (commons[k] ?? 0) + v;
  const u = scionCombatant(p, { id: 1, col: 0, row: 0, gear: gearTotals(s, p), house: s.houses[p.house], commons });
  const m = u.mods;
  const pct = (n = 0) => 1 + n / 100;
  const drill = u.weapon.reach === "ranged" ? (m.rangedAccuracy ?? 0) : (m.meleeAccuracy ?? 0);
  const hitMult = pct(m.physicalDamagePct) * pct(m.damagePct);
  const critMult = C.crit.mult + (m.critMult ?? 0) / 100;
  const attack = Math.round(baseDamage(u, ATTACK) * hitMult);
  let offHand: number | undefined;
  if (u.offWeapon) {
    const main = u.weapon;
    u.weapon = u.offWeapon;
    offHand = Math.round(baseDamage(u, { ...ATTACK, power: offHandPct(u) / 100 }) * hitMult);
    u.weapon = main;
  }
  return {
    hp: u.maxHp,
    mp: u.maxMp,
    sanity: u.maxSanity,
    speed: u.speed,
    accuracy: u.weapon.acc + u.accuracy + (m.accuracy ?? 0) + drill,
    spellAccuracy: Math.min(C.hitClamp[1], Math.round(C.spellAccuracy.base + C.spellAccuracy.sagacity * u.sagacity)),
    evasion: Math.max(0, u.evasion + (m.evasion ?? 0)),
    crit: C.crit.base + u.weapon.crit + (m.crit ?? 0),
    critMult: Math.round(critMult * 100) / 100,
    attack,
    attackCrit: Math.round(baseDamage(u, ATTACK) * hitMult * critMult),
    attackSpread: spreadOf(u, ATTACK),
    ...(offHand !== undefined ? { offHand } : {}),
    guard: u.guard + (m.shieldbearer && u.offhand === "shield" ? Math.floor(u.resilience / C.knight.shieldbearerDiv) : 0),
    defense: u.defense,
    counter: u.counter,
    resist: u.resist,
    dur: u.maxDur!,
  };
}
