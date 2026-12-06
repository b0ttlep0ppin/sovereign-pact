// The command bar (SPEC §15.5): when a battle waits on one of your Scions, what they can do from where
// they stand. A choice aimed at the Scion goes at once; one aimed at someone, or at an area, asks for
// the cell (click it, or move through them with the arrows and press Enter). A move may come before the
// action or after it (§10.4): after it, the bar offers only the move or the turn's end.
import { areaCells, fitsPattern, type Aim, type Cell, type Choice, type ComboView, type Command, type TurnView } from "@vibepulse/shared/games/sovereign-pact";
import { Content, TUNING } from "@vibepulse/shared/games/sovereign-pact";
import { useState } from "react";
import StatusWords from "./StatusWords";

/** A choice waiting for its cell: the cells it may go to, the one under the cursor, and what it sends. */
export interface Aiming {
  label: string;
  cells: Cell[];
  cursor: number;
  send: (at: Cell) => Command;
  /** For an area choice: the cells it covers when aimed at a cell, lit before it is cast. */
  covers?: (at: Cell) => Cell[];
  /** For each cell, the chance in % to land on whoever stands there (foes only). */
  hit?: number[];
}

const ALL = (side: Cell["side"]): Cell[] => Array.from({ length: 24 }, (_, i) => ({ side, col: i % 3, row: Math.floor(i / 3) }));

/** The cells a choice can be aimed at, or null when it needs none. */
export const cellsOf = (c: Aim): Cell[] | null => (c.aim === "unit" ? c.targets : c.aim === "area" ? ALL(c.side) : null);

/** What a choice does, in a line, for the panel under the buttons. */
const ABOUT: Record<string, string> = {
  // Josh 2026-12-02: "Tooltips/explanations for mouse hovering actions in combat (what does defend do etc)"
  // and "Does Dual wielding currently work? … Should say this somewhere."
  attack: `A blow with the weapon in hand; every hit builds TP. A one-handed weapon with the other hand empty hits ${TUNING.combat.freeHandPct}% harder. With a weapon in each hand, the off hand strikes the same foe after the main hand, at ${TUNING.combat.dualWield.offPower}% power (${TUNING.combat.dualWield.mastery}% with Dual Wield Mastery); skills use the main hand only.`,
  move: "Step to another cell, before acting or after.",
  end: "End the turn where they stand.",
  defend: `Brace until their next turn: physical blows deal ${TUNING.combat.defend}% less and injury rolls go a step easier. It costs ${TUNING.combat.cost.defend} CT rather than ${TUNING.combat.cost.action}, so their next turn comes sooner.`,
  combo: "Chain moves into one strike, paying TP for each; a finisher ends it.",
  gambits_turn: "Let their gambits choose this one turn for them.",
  gambits_battle: "Hand the rest of this battle to the gambits. Take command back at any turn; they hand it back when a foe winds up a telegraphed blow.",
  finale: "With all three songs playing: end them all at once in a blow of Sagacity to every enemy.",
};
export const aboutOf = (id: string): string => ABOUT[id] ?? Content.ACTIVE_BY_ID.get(id)?.text ?? Content.CONSUMABLE_BY_ID.get(id)?.text ?? "";

const cost = (c: Choice) => [c.mp ? `${c.mp} MP` : "", c.tp ? `${c.tp} TP` : ""].filter(Boolean).join(", ");

/** "Blind 41% before their resist", for each ailment a choice may leave (Josh 2026-12-02: "give the blind chance"). */
export const oddsOf = (c: Choice): string | undefined =>
  c.ailments?.length ? c.ailments.map((x) => `${x.status.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())} ${x.chance}%`).join(", ") + " before their resist" : undefined;

interface Props {
  turn: TurnView;
  name: string;
  /** Where the Scion stands, for a choice aimed at themself. */
  at: Cell;
  aiming: Aiming | null;
  aim: (a: Aiming | null) => void;
  send: (c: Command) => void;
  /** Lights the cells a choice under the pointer would strike, or clears them (null). */
  preview?: (cells: Cell[] | null) => void;
  /** Shows the turn order should the choice under the pointer be taken, or clears it (null). */
  forecast?: (order: Choice["order"] | null) => void;
  /** Hands this seat's turns to the gambits for the rest of the battle, turn by turn; else the battle goes to them whole. */
  gambitsBattle?: () => void;
}

/** A line runs from the Scion's own row across the enemy (Josh 2026-12-02: "highlight the row they are gonna effect"). */
export const lineCells = (shape: string, at: Cell): Cell[] | null => (shape.startsWith("line") ? [0, 1, 2].map((col) => ({ side: "enemy" as const, col, row: at.row })) : null);

/** Under the pointer, a choice aimed at one foe lights every cell it can reach (Josh 2026-12-02: "Highlight targetable areas"). */
const inReach = (c: Choice & Aim): Cell[] | null => (c.aim === "unit" && c.targets.some((t) => t.side === "enemy") ? c.targets : null);

/** A choice's shape: its own when aimed at an area, else its ability's. */
const shapeOf = (c: Choice & Aim): string => ("shape" in c ? c.shape : (Content.ACTIVE_BY_ID.get(c.id)?.shape ?? "single"));

/** Shapes aimed at one foe that strike more than its cell: light the rest while aiming. */
const SPREADS = new Set(["row", "column", "band", "burst", "cross", "checker"]);

export default function CommandBar({ turn, name, at, aiming, aim, send, preview, forecast, gambitsBattle }: Props) {
  const [chain, setChain] = useState<string[] | null>(null);
  // The choice under the pointer or the keyboard, described below the buttons.
  const [about, setAbout] = useState<{ name: string; text: string; why?: string | null; cost?: string; odds?: string } | null>(null);
  // A Job's abilities sit under its command set's name (Josh: "a sub menu for each job's commands"), as do the items.
  const [menu, setMenu] = useState<string | null>(null);
  const setOf = (id: string): string | null => {
    const job = Content.ACTIVE_BY_ID.get(id)?.job;
    return job ? (Content.JOB_BY_ID.get(job)?.set ?? null) : null;
  };
  const plain = turn.abilities.filter((c) => setOf(c.id) === null);
  const sets: [string, typeof turn.abilities][] = [];
  for (const c of turn.abilities) {
    const set = setOf(c.id);
    if (set === null) continue;
    const at = sets.find(([s]) => s === set);
    if (at) at[1].push(c);
    else sets.push([set, [c]]);
  }
  const abilityButton = (c: (typeof turn.abilities)[number]) => (
    <li key={c.id}>
      <button type="button" className="sp-button sp-command__choice" data-sfx={cellsOf(c) ? "ui_select" : "ui_confirm"} disabled={!!c.why} title={[aboutOf(c.id), oddsOf(c) ?? "", c.why ? `Cannot: ${c.why}` : ""].filter(Boolean).join("\n") || undefined} {...tell(c.name, c.id, { why: c.why, cost: cost(c), odds: oddsOf(c) }, lineCells(shapeOf(c), at) ?? inReach(c), c.order)} onClick={() => pick(c, (target) => ({ action: { do: "ability", ability: c.id, target } }))}>
        {c.name}
        {cost(c) ? <small> {cost(c)}</small> : null}
      </button>
    </li>
  );
  const tell = (name: string, id: string, extra: { why?: string | null; cost?: string; odds?: string } = {}, cells: Cell[] | null = null, order: Choice["order"] | null = null) => {
    const show = () => {
      setAbout({ name, text: aboutOf(id), ...extra });
      preview?.(cells);
      forecast?.(order);
    };
    const hide = () => {
      preview?.(null);
      forecast?.(null);
    };
    return { onMouseEnter: show, onFocus: show, onMouseLeave: hide, onBlur: hide };
  };
  const pick = (c: Choice & Aim, act: (target: Cell) => Command) => {
    const cells = cellsOf(c);
    if (!cells) send(act(at));
    else aim({ label: c.name, cells, cursor: 0, send: act, ...(c.aim === "area" || (c.aim === "unit" && SPREADS.has(shapeOf(c).split(":")[0]!)) ? { covers: (at: Cell) => areaCells(shapeOf(c), at) } : {}), ...(c.aim === "unit" && c.hit ? { hit: c.hit } : {}) });
  };
  if (turn.dice) {
    // The Gambler's dice are down (§12.2): keep the total, or throw again and risk it.
    const d = turn.dice;
    const now = d.rolls.at(-1)!;
    return (
      <div className="sp-command sp-dice-choice" role="group" aria-label={`${name}'s dice`}>
        <span>
          <strong>{d.name}</strong>: {d.rolls.length > 1 ? `Doubled down ${d.rolls.length - 1} ${d.rolls.length === 2 ? "time" : "times"}; now ` : "rolled "}
          <b className="sp-dice-choice__total">
            {now.dice[0]} + {now.dice[1]} = {now.total}
          </b>
          . Double Down throws again and the new total stands,{" "}
          {now.total - d.margin >= 2 ? `unless it is ${now.total - d.margin} or less: then the move fizzles and the turn is lost.` : "and from here it cannot fizzle."}
        </span>
        <span className="sp-actions">
          <button type="button" className="sp-button" data-sfx="ui_confirm" autoFocus onClick={() => send({ dice: "keep" })}>
            Keep {now.total}
          </button>
          <button type="button" className="sp-button sp-button--quiet" disabled={d.left <= 0} title={d.left <= 0 ? "No more Double Downs" : undefined} onClick={() => send({ dice: "double" })}>
            Double Down{d.left > 0 ? ` (${d.left} left)` : ""}
          </button>
        </span>
      </div>
    );
  }
  if (aiming)
    return (
      <div className="sp-command" role="group" aria-label="Choose a target">
        <span>
          <strong>{aiming.label}</strong>: choose {aiming.cells.length === 1 ? "the" : "a"} target. Click one, or pick with the arrows and press Enter.
          {aiming.hit?.[aiming.cursor] !== undefined && aiming.hit[aiming.cursor]! < 100 ? <b className="sp-command__hit"> {aiming.hit[aiming.cursor]}% to hit.</b> : null}
        </span>
        <button type="button" className="sp-button" data-sfx="ui_confirm" onClick={() => send(aiming.send(aiming.cells[aiming.cursor]!))}>
          Confirm
        </button>
        <button type="button" className="sp-button sp-button--quiet" onClick={() => aim(null)}>
          Back
        </button>
      </div>
    );
  if (turn.acted)
    return (
      <div className="sp-command" role="group" aria-label={`${name}'s turn`}>
        <span>
          <strong>{name}</strong> has acted: move now, or end the turn where they stand?
        </span>
        <span className="sp-actions">
          {!turn.moved && turn.moves.length ? (
            <button type="button" className="sp-button sp-command__choice" title={ABOUT.move} onClick={() => aim({ label: "Move", cells: turn.moves.map(([col, row]) => ({ side: "party", col, row })), cursor: 0, send: (c) => ({ move: [c.col, c.row] }) })}>
              Move
            </button>
          ) : null}
          <button type="button" className="sp-button sp-command__choice is-plain" data-sfx="ui_confirm" title={ABOUT.end} autoFocus onClick={() => send({ end: true })}>
            End the turn
          </button>
        </span>
      </div>
    );
  if (chain && turn.combo)
    return (
      <Combo
        combo={turn.combo}
        name={name}
        chain={chain}
        set={setChain}
        strike={(moves) => {
          const act = (target: Cell): Command => ({ action: { do: "combo", moves, target } });
          if (moves.some((id) => turn.combo!.moves.find((m) => m.id === id)?.strike)) aim({ label: "The combo", cells: turn.combo!.targets, cursor: 0, send: act });
          else send(act(at));
          setChain(null);
        }}
      />
    );
  return (
    <div className="sp-command" role="group" aria-label={`${name}'s turn`}>
      <span>
        <strong>{name}</strong>: what do they do?
      </span>
      <ul className="sp-command__choices" aria-label={menu ?? "Commands"}>
        {menu === null ? (
          <>
            {plain.map(abilityButton)}
            {sets.map(([set, list]) => (
              <li key={set}>
                <button type="button" className="sp-button sp-command__choice is-set" disabled={list.every((c) => !!c.why)} {...tell(set, "", { cost: `${list.length} ${list.length === 1 ? "ability" : "abilities"}` })} onClick={() => setMenu(set)}>
                  {set} ▸
                </button>
              </li>
            ))}
            {turn.items.length ? (
              <li>
                <button type="button" className="sp-button sp-command__choice is-item" {...tell("Items", "", { cost: `${turn.items.length} in the satchel` })} onClick={() => setMenu("Items")}>
                  Items ▸
                </button>
              </li>
            ) : null}
          </>
        ) : (
          <>
            <li>
              <button type="button" className="sp-button sp-command__choice is-plain" onClick={() => setMenu(null)}>
                ◂ Back
              </button>
            </li>
            {menu === "Items"
              ? turn.items.map((c) => (
                  <li key={`item:${c.id}`}>
                    <button type="button" className="sp-button sp-command__choice is-item" data-sfx={cellsOf(c) ? "ui_select" : "ui_confirm"} disabled={!!c.why} title={[aboutOf(c.id), c.why ? `Cannot: ${c.why}` : ""].filter(Boolean).join("\n") || undefined} {...tell(c.name, c.id, { why: c.why, cost: `${c.left} left` })} onClick={() => pick(c, (target) => ({ action: { do: "item", item: c.id, target } }))}>
                      {c.name}
                      <small> ×{c.left}</small>
                    </button>
                  </li>
                ))
              : (sets.find(([s]) => s === menu)?.[1] ?? []).map(abilityButton)}
          </>
        )}
      </ul>
      <span className="sp-actions">
        {turn.combo ? (
          <button type="button" className="sp-button sp-command__choice" title={ABOUT.combo} {...tell("Build a combo", "combo", { cost: `${turn.combo.tp} TP` })} onClick={() => setChain([])}>
            Build a combo <small>{turn.combo.tp} TP</small>
          </button>
        ) : null}
        {!turn.moved && turn.moves.length ? (
          <button type="button" className="sp-button sp-command__choice is-plain" title={ABOUT.move} {...tell("Move", "move")} onClick={() => aim({ label: "Move", cells: turn.moves.map(([col, row]) => ({ side: "party", col, row })), cursor: 0, send: (c) => ({ move: [c.col, c.row] }) })}>
            Move
          </button>
        ) : null}
        <button type="button" className="sp-button sp-command__choice is-plain" data-sfx="ui_confirm" title={ABOUT.defend} {...tell("Defend", "defend", {}, null, turn.rest?.defend)} onClick={() => send({ action: { do: "defend" } })}>
          Defend
        </button>
        <button type="button" className="sp-button sp-command__choice is-plain" data-sfx="ui_confirm" title={ABOUT.gambits_turn} {...tell("Gambits: this turn", "gambits_turn")} onClick={() => send({ auto: "turn" })}>
          Gambits: this turn
        </button>
        <button type="button" className="sp-button sp-command__choice is-plain" data-sfx="ui_confirm" title={ABOUT.gambits_battle} {...tell("Gambits: the rest of the battle", "gambits_battle")} onClick={() => (gambitsBattle ? gambitsBattle() : send({ auto: "battle" }))}>
          Gambits: the rest of the battle
        </button>
      </span>
      <p className="sp-command__about" aria-live="polite">
        {about ? (
          <>
            <strong>{about.name}</strong>
            {about.cost ? <small> {about.cost}</small> : null}
            {about.text ? (
              <>
                {" "}
                · <StatusWords text={about.text} />
              </>
            ) : null}
            {about.odds ? <span className="sp-command__odds"> · {about.odds}</span> : null}
            {about.why ? <em> Cannot now: {about.why}.</em> : null}
          </>
        ) : (
          "Point at an action to see what it does."
        )}
      </p>
    </div>
  );
}

/** What each move in the chain costs: its own TP, plus the repeat cost for each earlier use of it. */
export function chainCost(combo: ComboView, chain: readonly string[]): { tp: number; mp: number } {
  let tp = 0;
  let mp = 0;
  chain.forEach((id, i) => {
    const m = combo.moves.find((x) => x.id === id)!;
    tp += m.tp + combo.repeatTp * chain.slice(0, i).filter((x) => x === id).length;
    mp += m.mp;
  });
  return { tp, mp };
}

/** Why `id` cannot go next in the chain, or null. */
export function cannotChain(combo: ComboView, chain: readonly string[], id: string): string | null {
  const m = combo.moves.find((x) => x.id === id)!;
  const last = combo.moves.find((x) => x.id === chain.at(-1));
  if (m.why) return m.why;
  if (last?.finisher) return "the finisher ended the combo";
  const after = chainCost(combo, [...chain, id]);
  if (after.tp > combo.tp) return "not enough TP";
  if (after.mp > combo.mp) return "not enough MP";
  if (m.finisher && !fitsPattern(m.finisher, chain.map((x) => ({ id: x, move: { tag: combo.moves.find((y) => y.id === x)!.tag } })))) return `needs ${m.finisher.replace(/,/g, ", ").replace(/^distinct:(\d+)$/, "$1 different moves")} first`;
  return null;
}

/** A Pugilist's turn as a chain (§12.2): add moves one after another, each paying TP, then strike. */
/**
 * How far a chain has come toward a finisher's pattern (Josh 2026-12-06: "it should show you what you need to do for
 * finishers somehow"): ready, or the tags still to play in order, or how many more different moves.
 */
export function finisherNeeds(combo: ComboView, chain: readonly string[], pattern: string): { ready: boolean; left: string } {
  const played = chain.map((id) => combo.moves.find((m) => m.id === id)!);
  const distinct = /^distinct:(\d+)$/.exec(pattern);
  if (distinct) {
    const more = Number(distinct[1]) - new Set(chain).size;
    return more <= 0 ? { ready: true, left: "" } : { ready: false, left: `${more} more different move${more === 1 ? "" : "s"}` };
  }
  const tags = pattern.split(",");
  const tail = played.map((m) => m.tag);
  // The longest run at the chain's end that starts the pattern: the rest is what is still to play.
  let k = Math.min(tags.length, tail.length);
  while (k > 0 && !tags.slice(0, k).every((t, i) => t === tail[tail.length - k + i])) k--;
  return k === tags.length ? { ready: true, left: "" } : { ready: false, left: tags.slice(k).join(", then ") };
}

function Combo({ combo, name, chain, set, strike }: { combo: ComboView; name: string; chain: string[]; set: (c: string[] | null) => void; strike: (moves: string[]) => void }) {
  const spent = chainCost(combo, chain);
  const nameOf = (id: string) => combo.moves.find((m) => m.id === id)?.name ?? id;
  const plain = combo.moves.filter((m) => !m.finisher);
  const finishers = combo.moves.filter((m) => m.finisher);
  const ended = !!combo.moves.find((x) => x.id === chain.at(-1))?.finisher;
  const ready = ended ? [] : finishers.filter((m) => finisherNeeds(combo, chain, m.finisher!).ready);
  const button = (m: ComboView["moves"][number]) => {
    const why = cannotChain(combo, chain, m.id);
    const tp = chainCost(combo, [...chain, m.id]).tp - spent.tp;
    const needs = m.finisher && !ended ? finisherNeeds(combo, chain, m.finisher) : null;
    return (
      <li key={m.id} className={needs?.ready ? "is-ready" : undefined}>
        <button type="button" className={`sp-button${m.finisher ? "" : " sp-button--quiet"}`} disabled={!!why} title={why ?? undefined} onClick={() => set([...chain, m.id])}>
          {m.name}
          <small>
            {" "}
            {tp} TP{m.mp ? `, ${m.mp} MP` : ""} · {m.finisher ? m.finisher.replace(/,/g, " ").replace(/^distinct:(\d+)$/, "$1 different") : m.tag}
          </small>
        </button>
        {needs ? <small className="sp-combo__needs">{needs.ready ? "Ready: add it to finish" : `Needs ${needs.left}`}</small> : null}
      </li>
    );
  };
  return (
    <div className="sp-command sp-combo" role="group" aria-label={`${name}'s combo`}>
      <span>
        <strong>{name}</strong>: chain moves, then strike. TP {combo.tp - spent.tp} of {combo.tp} left.
      </span>
      <ol className="sp-combo__chain" aria-label="The chain">
        {chain.length ? chain.map((id, i) => <li key={i}>{nameOf(id)}</li>) : <li className="is-empty">No moves yet</li>}
      </ol>
      {finishers.length ? (
        <p className="sp-combo__hint">
          {ended
            ? `${nameOf(chain.at(-1)!)} ends the chain: strike.`
            : ready.length
              ? `This chain earns ${ready.map((m) => m.name).join(" or ")}: add it to finish, or strike now without one.`
              : "Striking now lands these moves with no finisher."}
        </p>
      ) : null}
      <ul className="sp-command__choices" aria-label="Moves">
        {plain.map(button)}
      </ul>
      {finishers.length ? (
        <ul className="sp-command__choices" aria-label="Finishers">
          {finishers.map(button)}
        </ul>
      ) : null}
      <span className="sp-actions">
        <button type="button" className="sp-button" data-sfx="ui_confirm" disabled={!chain.length} onClick={() => strike(chain)}>
          Strike{chain.length ? ` (${chain.length} move${chain.length === 1 ? "" : "s"})` : ""}
        </button>
        <button type="button" className="sp-button sp-button--quiet" disabled={!chain.length} onClick={() => set(chain.slice(0, -1))}>
          Undo
        </button>
        <button type="button" className="sp-button sp-button--quiet" onClick={() => set(null)}>
          Back
        </button>
      </span>
    </div>
  );
}
