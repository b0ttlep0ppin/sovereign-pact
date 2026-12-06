// A Scion's battle numbers, the "More stats" tab of Readying (Josh 2026-12-02: "max hp, accuracy, crit,
// evasion, etc, sanity max, durability values, max damage"): what a battle starts them from, before the
// foe's own evasion, armor and affinity.
import type { SovView } from "@vibepulse/shared/games/sovereign-pact";

type Sheet = NonNullable<SovView["people"][number]["sheet"]>;

const PARTS = [
  ["head", "Head"],
  ["body", "Body"],
  ["arms", "Arms"],
  ["legs", "Legs"],
] as const;

export default function MoreStats({ sheet }: { sheet: Sheet }) {
  const rows: [string, string, string][] = [
    ["Max HP", `${sheet.hp}`, "Life a battle starts with when rested."],
    ["Max MP", `${sheet.mp}`, "What spells and arts draw on; it carries across an expedition."],
    ["Max Sanity", `${sheet.sanity}`, "The mind's guard against horrors; the Chapel fills it."],
    ["Speed", `${sheet.speed}`, "How fast their turns come round."],
    ["Accuracy", `${sheet.accuracy}%`, "Weapon, Guile, gear and drills; the foe's evasion comes off it."],
    ["Spell accuracy", `${sheet.spellAccuracy}%`, "A spell's chance to land, from Sagacity."],
    ["Evasion", `${sheet.evasion}%`, "Taken from a physical blow's chance to hit them."],
    ["Crit", `${sheet.crit}%`, `A crit lands ×${sheet.critMult}; a blow to the head adds 10%.`],
    ["Attack", `${sheet.attack}`, `An Attack's average damage before the foe's armor and affinity; each blow strays up to ${sheet.attackSpread}% either way.`],
    ["Attack, crit", `${sheet.attackCrit}`, "The same blow as a crit."],
    ...(sheet.offHand !== undefined ? [["Off hand", `${sheet.offHand}`, "The second blade's blow after an Attack."] as [string, string, string]] : []),
    ["Block", `${sheet.guard}%`, "Chance to halve a physical blow."],
    ["Armor", `${sheet.defense}`, "Taken from every physical blow that lands."],
    ["Counter", `${sheet.counter}%`, "Chance to strike back at a melee blow that lands."],
    ["Physical resist", `${sheet.resist.physical}%`, "Against Poison, Blind, Stun and the like."],
    ["Mental resist", `${sheet.resist.mental}%`, "Against Sleep, Fear, Charm and Silence."],
  ];
  return (
    <>
      <h3>In battle</h3>
      <dl className="sp-more">
        {rows.map(([name, n, about]) => (
          <div key={name} title={about}>
            <dt>{name}</dt>
            <dd>{n}</dd>
          </div>
        ))}
      </dl>
      <h3>Durability</h3>
      <dl className="sp-more" aria-label="Durability">
        {PARTS.map(([loc, name]) => (
          <div key={loc} title="A part at 0 is Broken until mended.">
            <dt>{name}</dt>
            <dd>{sheet.dur[loc]}</dd>
          </div>
        ))}
      </dl>
      <p className="sp-event__status">Statuses, the rank they stand in and the foe's own armor, evasion and affinity come on top in the fight.</p>
    </>
  );
}
