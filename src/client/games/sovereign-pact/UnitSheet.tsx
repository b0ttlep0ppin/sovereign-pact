// A combatant's sheet, opened by clicking them in a battle (Josh 2026-12-02: "Popup character sheet when
// clicking on a unit in combat"): how they stand now, and for a Scion who they are; for a creature, its
// ways. What a Soothsayer's Commune read is shown once read, never before. A Scion's is their whole card
// (Josh 2026-12-04: "full character cards"): portrait, traits and Tarot, injuries, gear, passives, more stats.
import { Content, ELEMENTS, FLAG, itemName, type ReplayUnit, type SovView, type Vitals } from "@vibepulse/shared/games/sovereign-pact";
import { useEffect, useRef } from "react";
import MoreStats from "./MoreStats";
import { moveTip } from "./moves";
import { SLOT_NAMES } from "./Readying";
import { BUST, TraitList } from "./Roster";
import ScionSprite, { lookOf } from "./ScionSprite";
import { affinityText } from "./Stats";
import { statusAbout, statusName } from "./statusLook";

const STAT_NAMES = ["Might", "Resilience", "Guile", "Acuity", "Sagacity", "Speed"];
const PARTS = ["Head", "Body", "Arms", "Legs"];
const words = (id: string) => id.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

export default function UnitSheet({ unit, v, view, onClose }: { unit: ReplayUnit; v: Vitals; view: SovView; onClose: () => void }) {
  const [, hp, mp, tp, sanity, , , flags, dur, statuses] = v;
  const who = unit.person !== undefined ? view.people.find((p) => p.id === unit.person) : undefined;
  const foe = unit.enemy ? Content.ENEMY_BY_ID.get(unit.enemy) : undefined;
  const close = useRef<HTMLButtonElement>(null);
  useEffect(() => close.current?.focus(), []);
  const state = flags & FLAG.dead ? "Dead" : flags & FLAG.down ? "Down" : flags & FLAG.lastStand ? "Last Stand" : null;
  const marks = [...new Set(statuses.map((x) => x.split("@")[0]!))];
  const gear = (Object.keys(SLOT_NAMES) as (keyof typeof SLOT_NAMES)[]).flatMap((slot) => {
    const it = view.items.find((i) => i.id === who?.gear?.[slot]);
    return it ? [[slot, itemName(it)] as const] : [];
  });
  return (
    <div className="sp-sheet" role="dialog" aria-modal="true" aria-label={`${unit.name}'s sheet`} onClick={onClose} onKeyDown={(e) => e.key === "Escape" && (e.stopPropagation(), onClose())}>
      <div className={`sp-sheet__card${who ? " sp-sheet__card--scion" : ""}`} onClick={(e) => e.stopPropagation()}>
        <header>
          {who ? <ScionSprite className="sp-sheet__portrait" look={lookOf(who, view.houses[who.house]?.colors, view.items)} crop={BUST} size={(64 * 64) / BUST[2]} /> : null}
          <h3>{unit.name}</h3>
          <small>
            {who ? `Level ${who.level} ${who.job ? (Content.JOB_BY_ID.get(who.job)?.name ?? words(who.job)) : "Recruit"}${who.status === "recruit" ? "" : ` of House ${view.houses[who.house]?.name ?? ""}`}` : foe ? foe.tags.map(words).join(", ") : unit.summon ? "Summoned" : ""}
            {state ? ` · ${state}` : ""}
          </small>
        </header>
        <dl className="sp-sheet__pools">
          <dt>HP</dt>
          <dd>
            {hp}/{unit.maxHp}
          </dd>
          {unit.maxMp ? (
            <>
              <dt>MP</dt>
              <dd>
                {mp}/{unit.maxMp}
              </dd>
            </>
          ) : null}
          <dt>TP</dt>
          <dd>{tp}</dd>
          {unit.maxSanity ? (
            <>
              <dt>Sanity</dt>
              <dd>
                {sanity}/{unit.maxSanity}
              </dd>
            </>
          ) : null}
        </dl>
        {unit.maxDur ? (
          <dl className="sp-sheet__pools" aria-label="Durability">
            {PARTS.map((part, i) => (
              <span key={part}>
                <dt>{part}</dt>
                <dd>
                  {dur[i] ?? 0}/{unit.maxDur![i] ?? 0}
                </dd>
              </span>
            ))}
          </dl>
        ) : null}
        {who?.stats ? (
          <dl className="sp-sheet__stats" aria-label="Stats">
            {who.stats.map((n, i) => (
              <span key={i} title={who.statFrom?.[i]?.join("\n")}>
                <dt>{STAT_NAMES[i]}</dt>
                <dd>{n}</dd>
              </span>
            ))}
          </dl>
        ) : null}
        {marks.length ? (
          <ul className="sp-sheet__list" aria-label="Statuses">
            {marks.map((m) => (
              <li key={m}>
                <strong>{statusName(m)}</strong> {statusAbout(statuses.find((x) => x.startsWith(m)) ?? m)}
              </li>
            ))}
          </ul>
        ) : null}
        {who ? <TraitList p={who} view={view} /> : null}
        {who?.injuries.length ? (
          <p className="sp-sheet__line">
            Injuries:{" "}
            {who.injuries.map((i, n) => {
              const def = Content.INJURY_BY_ID.get(i.id);
              return (
                <span key={i.id} title={def?.text}>
                  {n ? ", " : ""}
                  {def?.name ?? words(i.id)}
                  {i.years > 0 ? ` (heals after Year ${view.year + i.years - 1})` : " (for life)"}
                </span>
              );
            })}
          </p>
        ) : null}
        {gear.length ? (
          <dl className="sp-sheet__gear" aria-label="Gear">
            {gear.map(([slot, name]) => (
              <span key={slot}>
                <dt>{SLOT_NAMES[slot]}</dt>
                <dd>{name}</dd>
              </span>
            ))}
          </dl>
        ) : null}
        {who?.kit?.passives.length ? (
          <p className="sp-sheet__line">Passives: {who.kit.passives.map((id) => Content.JOB_PASSIVE_BY_ID.get(id)?.name ?? words(id)).join(", ")}</p>
        ) : null}
        {unit.read ? (
          <p className="sp-sheet__line">
            Communed:{unit.read.weak ? ` weak at the ${unit.read.weak.location} (×${unit.read.weak.mult});` : ""}{" "}
            {Object.entries(unit.read.affinity)
              .filter(([, n]) => n)
              .map(([el, n]) => `${words(el)} ${n! > 0 ? "+" : ""}${n}`)
              .join(", ") || "no elemental leanings"}
          </p>
        ) : null}
        {who?.aff?.some((n) => n) ? (
          <p className="sp-sheet__line">
            Affinity:{" "}
            {who.aff
              .map((n, i) => [words(ELEMENTS[i] ?? ""), n] as const)
              .filter(([, n]) => n)
              .map(([el, n], k) => (
                <span key={el} title={`${el} ${affinityText(el, n)}`}>
                  {k ? ", " : ""}
                  {el} {n > 0 ? "+" : ""}
                  {n}
                </span>
              ))}
          </p>
        ) : null}
        {foe ? (
          <ul className="sp-sheet__list" aria-label="Its ways">
            {foe.abilities.map((a) => (
              <li key={a.id}>{moveTip(a.id)}</li>
            ))}
          </ul>
        ) : null}
        {who?.sheet ? (
          <details className="sp-sheet__more">
            <summary>More stats</summary>
            <MoreStats sheet={who.sheet} />
          </details>
        ) : null}
        <button type="button" className="sp-button" ref={close} onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}
