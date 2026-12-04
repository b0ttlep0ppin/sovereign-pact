// A combatant's sheet, opened by clicking them in a battle (Josh 2026-12-02: "Popup character sheet when
// clicking on a unit in combat"): how they stand now, and for a Scion who they are; for a creature, its
// ways. What a Soothsayer's Commune read is shown once read, never before.
import { Content, ELEMENTS, FLAG, type ReplayUnit, type SovView, type Vitals } from "@vibepulse/shared/games/sovereign-pact";
import { useEffect, useRef } from "react";
import { moveTip } from "./moves";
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
  return (
    <div className="sp-sheet" role="dialog" aria-modal="true" aria-label={`${unit.name}'s sheet`} onClick={onClose} onKeyDown={(e) => e.key === "Escape" && (e.stopPropagation(), onClose())}>
      <div className="sp-sheet__card" onClick={(e) => e.stopPropagation()}>
        <header>
          <h3>{unit.name}</h3>
          <small>
            {who ? `Level ${who.level} ${who.job ? words(who.job) : "Recruit"}` : foe ? foe.tags.map(words).join(", ") : unit.summon ? "Summoned" : ""}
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
        {who?.traits.length ? <p className="sp-sheet__line">Traits: {who.traits.map((t) => Content.TRAIT_BY_ID.get(t)?.name ?? words(t)).join(", ")}</p> : null}
        {who?.injuries.length ? <p className="sp-sheet__line">Injuries: {who.injuries.map((i) => Content.INJURY_BY_ID.get(i.id)?.name ?? words(i.id)).join(", ")}</p> : null}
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
              .map((n, i) => (n ? `${words(ELEMENTS[i] ?? "")} ${n > 0 ? "+" : ""}${n}` : ""))
              .filter(Boolean)
              .join(", ")}
          </p>
        ) : null}
        {foe ? (
          <ul className="sp-sheet__list" aria-label="Its ways">
            {foe.abilities.map((a) => (
              <li key={a.id}>{moveTip(a.id)}</li>
            ))}
          </ul>
        ) : null}
        <button type="button" className="sp-button" ref={close} onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}
