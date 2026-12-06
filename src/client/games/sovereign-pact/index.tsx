// The Sovereign Pact's client: what a seat sees and the moves it can send, from its view alone (the
// same props Vibe Pulse's room gives a game). Milestone 0 is a plain read-out of the campaign so the
// rules can be watched in play; Milestone 8 gives it screens: founding, the town, the expedition, battle.
import type { GameClientProps } from "@vibepulse/shared";
import { Content, netOf, nominable, TIER_NAMES, TUNING, type SovMove, type SovView } from "@vibepulse/shared/games/sovereign-pact";
import { useEffect, useRef, useState } from "react";
import AccessPanel, { accessAttrs, useAccess } from "./Access";
import BattleScreen from "./BattleScreen";
import Homecoming, { useHomecoming } from "./Homecoming";
import CampScene, { useCamp } from "./CampScene";
import EventOutcome, { useTold } from "./EventOutcome";
import Resolved, { useResolved } from "./Resolved";
import { ChronicleLine } from "./LogIcons";
import Credits from "./CreditsScreen";
import MusicPanel, { useMusic, useMusicSettings } from "./MusicPlayer";
import { battleTrack, sceneTrack } from "./tracks";
import { useUiSounds } from "./uiSound";
import ChainMap from "./ChainMap";
import Deals, { DealNotice } from "./Deals";
import Formation from "./Formation";
import Decisions, { OmensPanel } from "./Decisions";
import Tabs from "./Tabs";
import ScionFace from "./ScionFace";
import Satchel, { fitted, type Pack } from "./Satchel";
import Market from "./Market";
import Prologue, { prologueTold } from "./Prologue";
import HouseDesigner from "./HouseDesigner";
import Readying from "./Readying";
import Roster from "./Roster";
import ScionSprite, { lookOf } from "./ScionSprite";
import { HERALDRY_COLORS, Emblem, inkOf } from "./Emblem";
import { Named } from "./Named";
import { ruleTags } from "./eventTags";
import RiftGate from "./RiftGate";
import TownMap from "./TownMap";
import Volunteers from "./Volunteers";
import Works from "./Works";
import "./SovereignPact.css";

type Props = GameClientProps<SovView, SovMove>;

const CATEGORY_NAMES: Record<string, string> = {
  lineage: "Lineage",
  valor: "Valor",
  treasury: "Treasury",
  holdings: "Holdings",
  lore: "Lore",
  renown: "Renown",
  intrigue: "Intrigue",
  relics: "Relics",
};

const PHASE_NAMES: Record<SovView["phase"], string> = {
  founding: "Founding the Houses",
  omens: "Omens",
  settlement: "Settlement Phase",
  expedition: "Expedition Phase",
  reckoning: "Reckoning",
  over: "The campaign is over",
};

const STAT_LABELS = ["Mig", "Res", "Gui", "Acu", "Sag", "Spd"];

function Track({ label, value, danger }: { label: string; value: number; danger?: boolean }) {
  return (
    <div className="sp-track">
      <span className="sp-track__label">{label}</span>
      <span className="sp-track__bar" role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={value}>
        <span className={`sp-track__fill${danger ? " sp-track__fill--danger" : ""}`} style={{ width: `${value}%` }} />
      </span>
      <span className="sp-track__value">{value}</span>
    </div>
  );
}

function Timeline({ view }: { view: SovView }) {
  return (
    <ol className="sp-timeline" aria-label="Timeline">
      {Array.from({ length: view.years }, (_, i) => i + 1).map((year) => {
        const entries = view.timeline.filter((t) => t.year === year);
        const mandatory = view.mandatoryYears.includes(year);
        return (
          <li
            key={year}
            className={`sp-timeline__year${year === view.year ? " is-now" : ""}${year < view.year ? " is-past" : ""}${mandatory ? " is-mandatory" : ""}`}
            title={entries.map((e) => (e.id === "?" ? "Something waits" : e.id)).join(", ") || undefined}
          >
            <span>{year}</span>
            {mandatory ? <span className="sp-timeline__mark" aria-label="Fated Encounter" title="Fated Encounter: do or die">☠</span> : null}
          </li>
        );
      })}
    </ol>
  );
}

type Seen = SovView["battles"][number];
const WATCH_KEY = "sovereign-pact:watch-battles";
const readWatch = (): boolean => {
  try {
    return globalThis.localStorage?.getItem(WATCH_KEY) !== "no";
  } catch {
    return true;
  }
};

/**
 * The battles this seat has been sent, kept by the screen (the state drops them a move later), and
 * the queue to watch: new battles open on their own unless the viewer turned that off.
 */
function useBattles(battles: SovView["battles"], quiet: boolean, liveFrom: () => number) {
  const [last, setLast] = useState(battles);
  const [seen, setSeen] = useState<Seen[]>(battles);
  const [auto, setAuto] = useState(readWatch);
  const [queue, setQueue] = useState<string[]>(() => (readWatch() ? battles.map((b) => b.key) : []));
  // Battles just fought on screen open where the screen had got to, not from the start (Josh: not
  // "instantly cut back"), and play on to their ending.
  const [ended, setEnded] = useState<Record<string, number>>({});
  if (battles !== last) {
    setLast(battles);
    const fresh = battles.filter((b) => !seen.some((x) => x.key === b.key));
    if (fresh.length) {
      setSeen([...seen, ...fresh].slice(-12));
      // A battle just fought on screen opens where it was; others play from the start if watched.
      if (quiet) {
        setQueue([...queue, ...fresh.map((b) => b.key)]);
        setEnded({ ...ended, ...Object.fromEntries(fresh.map((b) => [b.key, liveFrom()])) });
      } else if (auto) setQueue([...queue, ...fresh.map((b) => b.key)]);
    }
  }
  const toggle = (on: boolean) => {
    setAuto(on);
    try {
      globalThis.localStorage?.setItem(WATCH_KEY, on ? "yes" : "no");
    } catch {
      // Storage blocked: the choice lasts this visit.
    }
  };
  return { seen, auto, toggle, watching: seen.find((b) => b.key === queue[0]), from: ended[queue[0] ?? ""], waiting: Math.max(0, queue.length - 1), watch: (key: string) => setQueue([key]), next: () => setQueue(queue.slice(1)) };
}

export default function SovereignPact({ view, isMyTurn, sendMove, lastError }: Props) {
  const fight = view.expedition?.fight ?? null;
  // The render a live battle ends on still knows it was live, so its replay does not open again.
  const [wasLive, setWasLive] = useState(!!fight);
  // The turn the live battle's screen has reached; a hidden battle opens on its ending.
  const [liveAt, setLiveAt] = useState(0);
  if (wasLive !== !!fight) {
    if (fight) setLiveAt(0);
    setWasLive(!!fight);
  }
  const [hidden, setHidden] = useState(false);
  const battles = useBattles(view.battles, wasLive, () => (hidden ? Infinity : liveAt));
  if (hidden && !fight) setHidden(false);
  // A fight hidden and opened again picks up at the turn being fought.
  const [resumed, setResumed] = useState(false);
  if (resumed && !fight) setResumed(false);
  // The story so far, as a campaign opens on founding, unless this page has told it already (Josh 2026-12-02:
  // the intro was missing on Vibe Pulse, whose lobby stands in for the standalone menu that played it).
  const [prologue, setPrologue] = useState(() => view.phase === "founding" && !view.muster && !prologueTold());
  const homecoming = useHomecoming(view);
  const camp = useCamp(view);
  const told = useTold(view);
  const resolved = useResolved(view);
  // The party waits for each House to take in a battle's end or an event's outcome (Josh 2026-11-03: "all
  // the battles are one after another"): once nothing is left on this screen to read, this House goes on.
  const halted = view.me !== null && !!view.expedition?.halt?.includes(view.me) && !fight && !battles.watching && !told.open;
  const onward = useRef(false);
  useEffect(() => {
    if (!halted) onward.current = false;
    else if (!onward.current) {
      onward.current = true;
      sendMove({ type: "onward" });
    }
  }, [halted, sendMove]);
  const [access, setAccess] = useAccess();
  const [music, setMusic] = useMusicSettings();
  const track = battles.watching ? battleTrack(battles.watching) : fight && !hidden ? battleTrack(fight.replay) : sceneTrack(view);
  useMusic(track, music);
  useUiSounds(music.sfx ? music.sfxVolume : 0);
  const mine = view.me === null ? null : view.houses[view.me]!;
  const others = view.people.filter((p) => p.host !== view.me);
  const open = view.phase === "settlement" && !!mine && !mine.sealed;
  /** Deals put to you and not yet answered, counted on their tabs. */
  const forMe = view.phase === "settlement" ? view.deals.filter((d) => d.to === view.me).length : 0;
  const ownScions = view.people.filter((p) => p.host === view.me && p.status === "scion");
  // Fielding your seats: the Scions you have chosen so far, which the formation shows before you send them.
  const exp = view.expedition;
  const seats = exp && view.me !== null ? (exp.seats[view.me] ?? 0) : 0;
  const mustering = !!exp && !!mine && exp.party[view.me!] === null && !exp.pool && !exp.event && !exp.fight && exp.leader === undefined && !exp.votes;
  const able = ableOf(view);
  const [pick, setPick] = useState<{ key: string; ids: number[] } | null>(null);
  // Sealing with Scions left unassigned asks first (Josh 2026-11-02): they would only idle.
  const [sealAsk, setSealAsk] = useState(false);
  const idle = view.people.filter((p) => p.host === view.me && p.status === "scion" && !view.mine?.assign[p.id]);
  // And with too few Scions left to fill the expedition's seats (Josh 2026-12-06: "a reminder to check there are enough scions to deploy").
  const share = view.mine?.seatShare;
  const short = share && share.able < share.seats ? share : null;
  const asks = idle.length > 0 || !!short;
  const pickKey = `${view.year}:${seats}`;
  const chosen = pick?.key === pickKey ? pick.ids.filter((id) => able.some((p) => p.id === id)) : able.slice(0, seats).map((p) => p.id);
  const setChosen = (ids: number[]) => setPick({ key: pickKey, ids });
  // The party's grid: everyone fielded so far, and while you choose, the Scions you have chosen.
  const fielded = (exp?.party ?? []).flatMap((x) => x ?? []);
  const byId = (id: number) => view.people.filter((p) => p.id === id);
  const partyPeople = mustering ? [...fielded, ...chosen].flatMap(byId) : fielded.length ? fielded.flatMap(byId) : ownScions;
  // One screen at a time (DECISIONS 8af): founding the House, the town, the expedition, the end.
  const scene = view.phase === "founding" ? "founding" : view.phase === "expedition" ? "expedition" : "town";
  const settings = (
    <details className="sp-settings">
      <summary aria-label="Settings">⚙ Settings</summary>
      <div className="sp-settings__body">
        <MusicPanel track={track} settings={music} set={setMusic} />
        <AccessPanel access={access} set={setAccess} />
        <Credits />
      </div>
    </details>
  );
  // For screen readers: says when the game comes round to this House, without moving focus.
  const turnNote = (
    <p className="sp-sr" role="status">
      {view.me === null || view.outcome ? "" : isMyTurn ? `Your turn: ${PHASE_NAMES[view.phase]}.` : "The other Houses are moving."}
    </p>
  );
  const error = lastError ? (
    <p className="sp-error" role="alert">
      {lastError.message}
    </p>
  ) : null;
  const chronicle = (
    <section className="sp-panel sp-chronicle" aria-label="Chronicle of the Year">
      <h2>What happened</h2>
      <ol className="sp-log">
        {view.log.slice(-12).map((line, i) => (
          <li key={i} className="sp-logline">
            <ChronicleLine line={line} view={view} />
          </li>
        ))}
      </ol>
    </section>
  );
  const battleList = battles.seen.length ? (
    <section className="sp-panel" aria-label="Battles">
      <h2>Battles</h2>
      <label className="sp-check">
        <input type="checkbox" checked={battles.auto} onChange={(e) => battles.toggle(e.target.checked)} /> Watch battles as they happen
      </label>
      <ul className="sp-battles">
        {[...battles.seen].reverse().map((b) => (
          <li key={b.key}>
            <span>
              Year {b.key.split(":")[0]}: {b.title} <small>({b.outcome === "victory" ? "won" : b.outcome === "defeat" ? "lost" : "withdrew"}, {b.frames.length} turns)</small>
            </span>
            <button type="button" className="sp-button sp-button--quiet" onClick={() => battles.watch(b.key)}>
              Watch
            </button>
          </li>
        ))}
      </ul>
    </section>
  ) : null;
  const houses = (
    <div className="sp-cols">
      <section className="sp-panel" aria-label="The Houses">
        <h2>The Houses</h2>
        <ul className="sp-houses">
          {view.houses.map((h) => (
            <li key={h.index} className={`sp-house${h.index === view.me ? " is-me" : ""}`} style={{ borderColor: HERALDRY_COLORS.get(h.colors[0]) }}>
              <Emblem emblem={h.emblem} colors={h.colors} size={40} />
              <div>
                <strong>House {h.name}</strong>
                <em>“{h.motto}”</em>
                <span className="sp-house__meta">
                  {h.element ?? "unaligned"} · {h.seat.replace(/_/g, " ")} · <span className={`sp-standing sp-standing--${h.standing}`}>{h.standing}</span>
                </span>
              </div>
              <span className="sp-house__sealed">{view.phase === "settlement" ? (h.sealed ? "sealed" : "deciding") : ""}</span>
            </li>
          ))}
        </ul>
      </section>
      {mine && view.mine ? (
        <section className="sp-panel" aria-label={`House ${mine.name}`}>
          <h2>House {mine.name}</h2>
          <p className="sp-private">
            Only you see this. Ambition: <strong>{CATEGORY_NAMES[view.mine.ambition.double]}</strong> counts double, <strong>{CATEGORY_NAMES[view.mine.ambition.halve]}</strong> half.
          </p>
          <dl className="sp-stats">
            <dt>Ascendancy</dt>
            <dd>{view.mine.ascendancy}</dd>
            {Object.entries(view.mine.score).map(([k, v]) => (
              <div key={k} className="sp-stats__row">
                <dt>{CATEGORY_NAMES[k]}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}
      {others.length ? (
        <section className="sp-panel" aria-label="People">
          <h2>{view.me === null ? "The Houses' Scions" : "Scions of the other Houses"}</h2>
          <PeopleTable people={others} houses={view.houses} />
        </section>
      ) : null}
    </div>
  );
  const battle = battles.watching ? (
    <BattleScreen key={battles.watching.key} replay={battles.watching} view={view} onClose={battles.next} waiting={battles.waiting} from={battles.from} fullLog={access.log} sound={music.sfx ? music.sfxVolume : 0} />
  ) : fight && !hidden ? (
    <BattleScreen
      key="live"
      replay={fight.replay}
      view={view}
      onClose={() => {
        setHidden(true);
        setResumed(true);
      }}
      resume={resumed}
      onAt={setLiveAt}
      fullLog={access.log}
      sound={music.sfx ? music.sfxVolume : 0}
      chime={music.chime}
      live={{
        turn: fight.turn,
        order: fight.order,
        waiting: fight.house === null || fight.house === view.me ? null : `House ${view.houses[fight.house]?.name}`,
        send: (c) => sendMove({ type: "command", ...c }),
        error: lastError,
      }}
    />
  ) : null;

  if (scene === "founding" && prologue) {
    return (
      <div className="sp sp--founding">
        {turnNote}
        <Prologue inline onDone={() => setPrologue(false)} />
      </div>
    );
  }

  if (scene === "founding") {
    return (
      <div className="sp sp--founding" {...accessAttrs(access)}>
        <header className="sp-head">
          <strong className="sp-head__title">Found your House</strong>
          <span className="sp-head__phase">{view.muster ? "The muster: choose your first Scions" : `${view.houses.filter((h) => h.sealed).length} of ${view.houses.length} Houses sworn`}</span>
          {settings}
        </header>
        {turnNote}
        {error}
        {view.muster ? <Volunteers view={view} sendMove={sendMove} /> : null}
        {mine && view.mine?.dealt && !view.muster ? (
          <section className="sp-panel sp-founding-panel" aria-label={`House ${mine.name}`}>
            <Founding view={view} sworn={mine.sealed} sendMove={sendMove} />
          </section>
        ) : null}
        {view.muster ? <Roster view={view} sendMove={sendMove} canAct={false} /> : null}
      </div>
    );
  }

  // A battle covers the screen: what lies under it stops moving (Josh 2026-12-06: "frame loss in sortie battles",
  // the Town Map's torn crown kept animating some seventy shapes behind the fight).
  return (
    <div className={`sp sp--${scene}${battle ? " is-battling" : ""}`} {...accessAttrs(access)}>
      <header className="sp-head" aria-label="The kingdom">
        <div className="sp-top__year">
          <strong>
            Year {view.year} <small>of {view.years}</small>
          </strong>
          <span>{PHASE_NAMES[view.phase]}</span>
        </div>
        <Track label={view.track} value={view.accord} danger={view.accord <= 25} />
        <Track label="Doom" value={view.doom} danger={view.doom >= 75} />
        <span className="sp-top__commons" title="The Commons: the city's own Gold and stores, filled by every House's tithe and spent by vote on projects and Crises.">
          Commons: {view.commons.gold} Gold
        </span>
        {view.phase === "settlement" && mine ? (
          isMyTurn ? (
            sealAsk && asks ? (
              <span className="sp-seal-ask" role="alertdialog" aria-label="Seal the Year?">
                {idle.length ? (
                  <span>
                    {idle.map((p) => p.name).join(", ")} {idle.length === 1 ? "has" : "have"} no assignment and will idle (Sanity +10% only).
                  </span>
                ) : null}
                {short ? (
                  <span>
                    Your House can expect {short.seats} seat{short.seats === 1 ? "" : "s"} on the expedition, but only {short.able} Scion{short.able === 1 ? "" : "s"} can take one
                    {short.sortie ? ` (${short.sortie} ${short.sortie === 1 ? "is" : "are"} going on the Sortie)` : ""}. Seats you cannot fill pass to the other Houses, or stand empty.
                  </span>
                ) : null}
                <button type="button" className="sp-button" data-sfx="ui_seal" onClick={() => (setSealAsk(false), sendMove({ type: "seal" }))}>
                  Seal anyway
                </button>
                <button type="button" className="sp-button sp-button--quiet" onClick={() => setSealAsk(false)}>
                  Back
                </button>
              </span>
            ) : view.mine?.owed ? (
              // Nobody seals with a question open to them (Josh 2026-11-03).
              <span className="sp-seal-owed">
                <button type="button" className="sp-button" disabled title={view.mine.owed}>
                  Seal the Year
                </button>
                <small>{view.mine.owed}</small>
              </span>
            ) : (
              <button type="button" className="sp-button" data-sfx={asks ? "ui_select" : "ui_seal"} onClick={() => (asks ? setSealAsk(true) : sendMove({ type: "seal" }))}>
                Seal the Year
              </button>
            )
          ) : (
            <button type="button" className="sp-button sp-button--quiet" onClick={() => sendMove({ type: "unseal" })}>
              Unseal
            </button>
          )
        ) : null}
        {settings}
      </header>
      {view.mine ? <Stores mine={view.mine} /> : null}
      <Timeline view={view} />
      {view.outcome ? (
        <p className={`sp-outcome${view.outcome.won ? " is-won" : ""}`} role="status">
          {view.outcome.reason}
        </p>
      ) : null}
      {turnNote}
      {error}

      {scene === "expedition" ? (
        <div className="sp-stage">
          <div className="sp-stage__main">
            {mine && view.expedition ? (
              <section className="sp-panel sp-panel--orders" aria-label="Your orders">
                <h2>Your orders</h2>
                <Muster view={view} sendMove={sendMove} chosen={chosen} setChosen={setChosen} openBattle={hidden ? () => setHidden(false) : undefined} />
              </section>
            ) : null}
            <ChainMap view={view} sendMove={sendMove} />
          </div>
          {/* The formation stands beside the road, under what happened (Josh 2026-11-10: use the width). */}
          <aside className="sp-stage__side">
            {battleList}
            {chronicle}
            {mine ? (
              <Formation
                view={view}
                people={partyPeople}
                sendMove={sendMove}
                canAct={!fight}
                title="The party's formation"
                note={mustering ? (chosen.length ? "The Scions you have chosen stand here when the first battle opens; move them now or later." : "Choose Scions in your orders to see where they will stand.") : undefined}
              />
            ) : null}
          </aside>
        </div>
      ) : (
        <div className="sp-stage">
          <div className="sp-stage__main">
            <TownMap view={view} sendMove={sendMove} canAssign={open} />
            <Tabs
              store="sovereign-pact:tab"
              label="The town"
              tabs={[
                ["gate", "The Rift Gate", view.phase === "settlement" || view.phase === "omens" ? <RiftGate view={view} sendMove={sendMove} canVote={open} /> : null],
                [
                  "people",
                  "Your people",
                  <Tabs
                    sub
                    store="sovereign-pact:tab:people"
                    label="Your people"
                    tabs={[
                      // Josh 2026-11-11: "Scions / Formation / Recruits".
                      ["roster", "Scions", <Roster view={view} sendMove={sendMove} canAct={open} only={["scion", "retired", "lost"]} />],
                      ["formation", "Formation", ownScions.length ? <Formation view={view} people={ownScions} sendMove={sendMove} canAct={!!mine && view.phase !== "over"} /> : null],
                      ["recruits", "Recruits", view.people.some((p) => p.host === view.me && p.status === "recruit") ? <Roster view={view} sendMove={sendMove} canAct={open} only={["recruit"]} /> : null],
                    ]}
                  />,
                ],
                ["readying", "Preparation", view.phase === "settlement" ? <Readying view={view} sendMove={sendMove} canAct={open} /> : null],
                [
                  "building",
                  "Construction",
                  view.phase === "settlement" ? (
                    <Tabs
                      sub
                      store="sovereign-pact:tab:building"
                      label="Construction"
                      tabs={[
                        ["house", "Your House", <Works view={view} sendMove={sendMove} canAct={open} part="house" />],
                        ["commons", "The Commons", <Works view={view} sendMove={sendMove} canAct={open} part="commons" />],
                      ]}
                    />
                  ) : null,
                ],
                [
                  "market",
                  "Commerce",
                  view.phase === "settlement" ? (
                    <Tabs
                      sub
                      store="sovereign-pact:tab:market"
                      label="Commerce"
                      tabs={[
                        ["market", "The Market", <Market view={view} sendMove={sendMove} canAct={open} part="market" />],
                        ["quartermaster", "The Quartermaster", <Market view={view} sendMove={sendMove} canAct={open} part="quartermaster" />],
                      ]}
                    />
                  ) : null,
                ],
                [
                  "houses",
                  forMe ? `The Houses (${forMe})` : "The Houses",
                  // Deals and the Omens' outcomes are between the Houses, so they are its sub-pages (Josh 2026-11-10).
                  <Tabs
                    sub
                    store="sovereign-pact:tab:houses"
                    label="The Houses"
                    tabs={[
                      ["houses", "The Houses", houses],
                      ["deals", forMe ? `Deals (${forMe})` : "Deals", view.phase === "settlement" ? <Deals view={view} sendMove={sendMove} canAct={open} /> : null],
                      ["omens", "What came of the Omens", view.phase === "settlement" && view.me !== null && view.omens?.length ? <OmensPanel view={view} /> : null],
                    ]}
                  />,
                ],
                ["battles", "Battles", battleList],
              ]}
            />
          </div>
          <aside className="sp-stage__side">
            {view.phase === "settlement" ? <Decisions view={view} sendMove={sendMove} canAct={open} omens={false} /> : null}
            {chronicle}
          </aside>
        </div>
      )}
      {battle ? null : <DealNotice view={view} sendMove={sendMove} canAct={open} />}
      {told.open && (told.fight || battles.watching) ? <EventOutcome view={view} onClose={told.close} toArms /> : battle ?? (homecoming.open ? <Homecoming view={view} onClose={homecoming.close} /> : camp.open ? <CampScene key={view.expedition?.talked?.length} view={view} onClose={camp.close} /> : told.open ? <EventOutcome view={view} onClose={told.close} /> : resolved.open && view.phase === "settlement" ? <Resolved view={view} fresh={resolved.fresh} onClose={resolved.close} /> : null)}
    </div>
  );
}

function PeopleTable({ people, houses }: { people: SovView["people"]; houses?: SovView["houses"] }) {
  if (!people.length) return <p className="sp-empty">Nobody.</p>;
  return (
    <div className="sp-table-wrap">
      <table className="sp-table">
        <thead>
          <tr>
            <th>Name</th>
            {houses ? <th>House</th> : null}
            <th>Status</th>
            <th>Job</th>
            <th>Lv</th>
            {STAT_LABELS.map((s) => (
              <th key={s}>{s}</th>
            ))}
            <th>Potential</th>
            <th>Tarot</th>
            <th>Sanity</th>
            <th>MP</th>
          </tr>
        </thead>
        <tbody>
          {people.map((p) => (
            <tr key={p.id}>
              <td>
                {p.name} <small>({p.age})</small>
              </td>
              {houses ? <td>{houses[p.host]?.name}</td> : null}
              <td>{p.status}</td>
              <td>{p.job?.replace(/_/g, " ") ?? "—"}</td>
              <td>{p.level}</td>
              {STAT_LABELS.map((s, i) => (
                <td key={s}>{p.base ? p.base[i] : "?"}</td>
              ))}
              <td>{p.potential ?? "?"}</td>
              <td>{p.tarot?.replace(/_/g, " ") ?? "?"}</td>
              <td>{p.sanity ?? "?"}</td>
              <td>{p.mp ?? "?"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const KIND_NAMES: Record<string, string> = { major: "Major", minor: "Minor", major_flaw: "Major Flaw", minor_flaw: "Minor Flaw", bloodline: "Bloodline" };

/** House creation (§5.1): the House designed step by step, or rolled whole, then sworn with an Ambition kept. */
function Founding({ view, sworn, sendMove }: { view: SovView; sworn: boolean; sendMove: (m: SovMove) => void }) {
  const h = view.houses[view.me!]!;
  const crunch = view.display === "crunch";
  if (sworn) {
    return (
      <div className="sp-founding">
        <ul className="sp-traits">
          {h.traits.map((id) => {
            const t = Content.HOUSE_TRAIT_BY_ID.get(id);
            return (
              <li key={id}>
                <strong>{t?.name ?? id}</strong> <small>{KIND_NAMES[t?.kind ?? "major"]}</small> — {crunch ? t?.crunch : t?.flavor}
              </li>
            );
          })}
        </ul>
        <div className="sp-actions">
          <span>Sworn. Waiting for the other Houses.</span>
          <button type="button" className="sp-button sp-button--quiet" onClick={() => sendMove({ type: "unseal" })}>
            Take back the oath
          </button>
        </div>
      </div>
    );
  }
  return (
    <div className="sp-founding">
      <HouseDesigner view={view} sendMove={sendMove} />
      <button type="button" className="sp-button sp-button--quiet" onClick={() => sendMove({ type: "random_house" })}>
        🎲 Roll a whole new House
      </button>
      <Oath dealt={view.mine!.dealt!} swear={(i) => sendMove({ type: "swear", ambition: i })} />
    </div>
  );
}

/** What each score category counts (§3.4), for choosing an Ambition. */
const CATEGORY_TEXT: Record<string, string> = {
  lineage: "living Scions and recruits, heirs, Wards hosted",
  valor: "bosses slain, expeditions attended and led, monsters killed",
  treasury: "wealth held at the end",
  holdings: "House buildings and estates",
  lore: "discoveries, bestiary entries",
  renown: "shared projects, Crises, lives saved, votes won",
  intrigue: "favors owed to you, secrets learned, deals honored",
  relics: "unique items and artifacts held at the end",
};

/** The last founding step: keep one of two secret Ambitions, then swear the Pact. */
function Oath({ dealt, swear }: { dealt: NonNullable<NonNullable<SovView["mine"]>["dealt"]>; swear: (i: 0 | 1) => void }) {
  const [choice, setChoice] = useState<0 | 1 | null>(null);
  return (
    <fieldset className="sp-oath">
      <legend>Swear the Pact</legend>
      <p className="sp-event__status">
        When you are happy with your House, choose its secret <strong>Ambition</strong>. At the end of the campaign each House scores in eight categories; your Ambition makes one of them count double and another count half. Only you will ever see it.
      </p>
      {dealt.map((a, i) => (
        <label key={i} className={`sp-oath__choice${choice === i ? " is-known" : ""}`}>
          <input type="radio" name="ambition" checked={choice === i} onChange={() => setChoice(i as 0 | 1)} />
          <span>
            <strong>{CATEGORY_NAMES[a.double]} counts double</strong>
            <span className="sp-ability__text">{CATEGORY_TEXT[a.double]}</span>
            <strong>{CATEGORY_NAMES[a.halve]} counts half</strong>
            <span className="sp-ability__text">{CATEGORY_TEXT[a.halve]}</span>
          </span>
        </label>
      ))}
      <button type="button" className="sp-button" data-sfx="ui_seal" disabled={choice === null} onClick={() => choice !== null && swear(choice)}>
        {choice === null ? "Choose an Ambition to swear" : "Swear the Pact"}
      </button>
      <p className="sp-event__status">The first Year begins once every House has sworn. Until then you can take the oath back and change anything.</p>
    </fieldset>
  );
}

/** The basic resources, always shown, then any rare material the House holds (§8.1). */
const BASICS = ["grain", "timber", "stone", "iron", "essence"] as const;
const titled = (k: string) => Content.RARE_MATERIALS.find((m) => m.id === k)?.name ?? k[0]!.toUpperCase() + k.slice(1);

const U = TUNING.economy.upkeep;
/** What each resource is for, on hover (Josh 2026-12-02: "Resources along the top (mouse hover for descriptions)"). */
const STORE_ABOUT: Record<string, string> = {
  gold: `Gold: buildings, promotions (${TUNING.promotion.gold} each), gear and orders. Each Scion costs ${U.scionGold} at the Reckoning; what you cannot pay becomes Debt, paid back out of later Gold.`,
  grain: `Grain: food. Each Scion and recruit eats ${U.scionGrain} at the Reckoning; when it runs out, your Scions go Hungry.`,
  timber: "Timber: the first material of every building and upgrade; Commons projects and Crises ask for it too.",
  stone: "Stone: walls and the larger buildings and upgrades; Commons projects and Crises ask for it too.",
  iron: "Iron: the forge, harder buildings and some orders; Crises ask for it too.",
  essence: "Essence: what the otherworld leaves behind, found on expeditions; for the stranger works and cures.",
};
const storeAbout = (k: string) => STORE_ABOUT[k] ?? `${titled(k)}: a rare material from the otherworld, for named works and the finest gear.`;

/** +8, −3, ±0. */
const signed = (n: number) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : "±0");

/** Your House's treasury and stores in one band under the header. */
function Stores({ mine }: { mine: NonNullable<SovView["mine"]> }) {
  const rare = Object.entries(mine.stores).filter(([k, n]) => !(BASICS as readonly string[]).includes(k) && n);
  const chip = (k: string, n: number, extra?: string) => {
    // What the next Reckoning brings, beside the amount, and each source on hover (Josh 2026-12-04).
    const lines = mine.ledger[k] ?? [];
    const net = netOf(lines, n);
    const tip = lines.length ? `${storeAbout(k)}\n\nAt the Reckoning:\n${lines.map((l) => `${signed(l.n)} ${l.why}`).join("\n")}\nNet ${signed(net)}` : storeAbout(k);
    return (
      <li key={k} className={`sp-stores__item sp-stores__item--${k}`} title={tip}>
        <span className="sp-stores__pip" aria-hidden="true" />
        <strong>{n}</strong> {titled(k)}
        {lines.length ? <span className={`sp-stores__net${net < 0 ? " is-loss" : ""}`}> ({signed(net)})</span> : null}
        {extra ? <small> {extra}</small> : null}
      </li>
    );
  };
  return (
    <ul className="sp-stores" aria-label="Your stores">
      {chip("gold", mine.gold, mine.debt ? `(${mine.debt} owed)` : undefined)}
      {BASICS.map((k) => chip(k, mine.stores[k] ?? 0))}
      {rare.map(([k, n]) => chip(k, n!))}
    </ul>
  );
}

/** Your Scions who can take a seat, strongest first. */
function ableOf(view: SovView) {
  // Those sent on the Sortie stay at the Rift Gate: they take no seat.
  return view.people.filter((p) => p.host === view.me && p.status === "scion" && view.mine?.assign[p.id]?.to !== "sortie").sort((a, b) => b.level - a.level || a.id - b.id);
}

/** The Expedition Phase (§9.2): field your Scions in your seats, then vote the party's Leader. */
function Muster({ view, sendMove, chosen, setChosen, openBattle }: { view: SovView; sendMove: (m: SovMove) => void; chosen: number[]; setChosen: (ids: number[]) => void; openBattle?: () => void }) {
  const e = view.expedition!;
  const me = view.me!;
  const seats = e.seats[me] ?? 0;
  const able = ableOf(view);
  const name = (id: number) => view.people.find((p) => p.id === id)?.name ?? `#${id}`;
  const [packing, setPacking] = useState<Pack>({});
  const [packing2, setPacking2] = useState<Pack>({});
  const [sides, setSides] = useState<Record<number, 0 | 1>>({});
  if (e.pool && e.draft?.length) {
    const turn = e.draft[0]!;
    const label = (x: (typeof e.pool)[number]) =>
      x.item
        ? `${TIER_NAMES[x.item.tier - 1]} ${Content.ITEM_BASE_BY_ID.get(x.item.base)?.name}`
        : Object.entries(x.stores ?? {})
            .map(([k, n]) => `${n} ${Content.RARE_MATERIALS.find((m) => m.id === k)?.name ?? k[0]!.toUpperCase() + k.slice(1)}`)
            .join(", ");
    return (
      <div className="sp-muster" aria-label="The draft">
        <p>The Houses claim shares of the haul; gear is drafted blind. {turn === me ? "Your pick." : `House ${view.houses[turn]?.name} picks.`}</p>
        <div className="sp-actions">
          {e.pool.map((x) => (
            <button key={x.id} type="button" className="sp-button" disabled={turn !== me} onClick={() => sendMove({ type: "draft", share: x.id })}>
              {label(x)}
            </button>
          ))}
        </div>
      </div>
    );
  }
  if (e.event) {
    const ev = Content.TRIP_EVENT_BY_ID.get(e.event.id);
    const mine = e.event.votes[me];
    return (
      <div className="sp-muster" aria-label="An event">
        <p>
          <strong>{ev?.title}</strong> {ev?.text}
        </p>
        {ev?.options.every((o) => o.rule === "secret") ? <p>Each House chooses in secret, for its own Scions.</p> : null}
        {mine === null && e.event.picks && ev ? (
          <EachScion view={view} sendMove={sendMove} picks={e.event.picks} options={ev.options} closed={e.closed} />
        ) : mine === null && ev ? (
          <EventVote view={view} sendMove={sendMove} />
        ) : (
          <p>{mine === -1 ? "Your House has no one in the party." : "You have chosen. Waiting for the other Houses."}</p>
        )}
      </div>
    );
  }
  if (e.fight) {
    const f = e.fight;
    const yours = f.house === me;
    return (
      <div className="sp-muster" aria-label="The battle">
        <p>
          {f.title}. {f.person === null ? "The battle runs on." : `${name(f.person)}'s turn${yours ? ": what do they do?" : `, waiting on House ${view.houses[f.house!]?.name}.`}`}
        </p>
        {openBattle ? (
          <button type="button" className="sp-button" onClick={openBattle}>
            Open the battle
          </button>
        ) : null}
        {yours ? (
          <div className="sp-actions">
            <button type="button" className="sp-button" onClick={() => sendMove({ type: "command", auto: "turn" })}>
              Follow their gambits this turn
            </button>
            <button type="button" className="sp-button sp-button--quiet" onClick={() => sendMove({ type: "command", auto: "battle" })}>
              Let the gambits fight the rest
            </button>
          </div>
        ) : null}
      </div>
    );
  }
  if (e.leader !== undefined) {
    const leads = view.people.find((p) => p.id === e.leader)?.host === me;
    return (
      <div className="sp-muster" aria-label="The expedition">
        <p>
          {name(e.leader)} leads. The party has passed {e.at} of {e.length} places{e.chain.length ? `: ${e.chain.join(", ")}` : ""}.
        </p>
        {e.split && !e.split.united ? (
          <p>
            The expedition walks as two parties. {name(e.split.leaders[1 - e.split.turn]!)}'s party{" "}
            {{ walking: "waits its turn", rallied: "waits at the meeting place", retreated: "has turned back", wiped: "is gone" }[e.split.state[1 - e.split.turn]!]}.
          </p>
        ) : null}
        {e.halt?.some((h) => h !== me) ? <p>Waiting for {e.halt.filter((h) => h !== me).map((h) => `House ${view.houses[h]?.name}`).join(" and ")} to take in what happened.</p> : null}
        {leads ? (
          <div className="sp-actions">
            <button type="button" className="sp-button" disabled={!!e.halt?.length} onClick={() => sendMove({ type: "press_on" })}>
              {e.at === e.length - 1 ? (e.split && !e.split.united ? "Go to the meeting place" : "Face the boss") : "Press on"}
            </button>
            {e.at < e.length - 1 ? (
              <button type="button" className="sp-button sp-button--quiet" onClick={() => sendMove({ type: "retreat" })}>
                Turn back
              </button>
            ) : null}
          </div>
        ) : null}
      </div>
    );
  }
  if (e.votes) {
    const party = e.party.flatMap((p) => p ?? []);
    return (
      <div className="sp-actions" aria-label="Choose the Leader">
        {e.votes[me] !== null ? (
          <span>You voted for {name(e.votes[me]!)}. Waiting for the other Houses.</span>
        ) : (
          party.map((id) => (
            <button key={id} type="button" className="sp-button" onClick={() => sendMove({ type: "lead", person: id })}>
              {name(id)} leads
            </button>
          ))
        )}
      </div>
    );
  }
  if (e.party[me] !== null) return <p>{seats ? `You sent ${e.party[me]!.map(name).join(", ") || "no one"}.` : "Your House has no seats this time."} Waiting for the other Houses.</p>;
  const toggle = (id: number) => setChosen(chosen.includes(id) ? chosen.filter((x) => x !== id) : chosen.length < seats ? [...chosen, id] : chosen);
  const full = chosen.length >= seats;
  // A 2×4 card (Josh 2026-12-05): each Scion goes in the first party or the second, the one with more room unless moved.
  const parties = e.parties;
  const placed: (0 | 1)[] = [];
  if (parties) {
    const left = [...parties.room];
    for (const id of chosen) {
      const side = sides[id] ?? (left[1]! > left[0]! ? 1 : 0);
      left[side]! -= 1;
      placed.push(side);
    }
  }
  const sideOf = (id: number) => placed[chosen.indexOf(id)] ?? 0;
  const inSide = (side: 0 | 1) => placed.filter((x) => x === side).length;
  const partyName = (side: 0 | 1) => (side ? "second" : "first");
  return (
    <div className="sp-muster sp-field">
      <p className="sp-field__count" role="status">
        <strong>
          {chosen.length} of {seats}
        </strong>{" "}
        seat{seats === 1 ? "" : "s"} filled.{" "}
        {seats ? (full ? "Your seats are full; set someone down to choose another." : "Click your Scions to choose who goes.") : "Your House has no seats this time."}
      </p>
      <div className="sp-field__cards" role="group" aria-label="Your Scions">
        {able.map((p) => {
          const on = chosen.includes(p.id);
          const colors = view.houses[p.house]?.colors;
          const job = p.job ? (Content.JOB_BY_ID.get(p.job)?.name ?? p.job) : "";
          return (
            <button
              key={p.id}
              type="button"
              className={`sp-field__card${on ? " is-chosen" : ""}`}
              aria-pressed={on}
              aria-label={`${p.name}, level ${p.level} ${job}`}
              disabled={!on && full}
              onClick={() => toggle(p.id)}
            >
              <ScionSprite look={lookOf(p, colors, view.items)} anim="idle" frame={0} size={56} />
              <span className="sp-field__name">{p.name.split(" ")[0]}</span>
              <small>
                L{p.level} {job}
              </small>
              <span className="sp-field__mark" aria-hidden="true">
                {on ? (parties ? `${sideOf(p.id) ? "Second" : "First"} party` : `Seat ${chosen.indexOf(p.id) + 1}`) : "Stays home"}
              </span>
            </button>
          );
        })}
      </div>
      {parties && seats ? (
        <div className="sp-parties" role="group" aria-label="The two parties">
          <p className="sp-event__status">This expedition walks as two parties of four, each with its own satchel. The Leader's party walks first.</p>
          {([0, 1] as const).map((side) => (
            <section key={side} className="sp-parties__col" aria-label={`The ${partyName(side)} party`}>
              <h3>
                The {partyName(side)} party{" "}
                <small>
                  {inSide(side)} of yours, room for {parties.room[side]}
                </small>
              </h3>
              <ul>
                {chosen
                  .filter((id) => sideOf(id) === side)
                  .map((id) => (
                    <li key={id}>
                      <span>{name(id)}</span>
                      <button type="button" className="sp-button sp-button--quiet" disabled={inSide((1 - side) as 0 | 1) >= parties.room[1 - side]!} onClick={() => setSides({ ...sides, ...Object.fromEntries(chosen.map((x, i) => [x, placed[i]!])), [id]: (1 - side) as 0 | 1 })}>
                        Move to the {partyName((1 - side) as 0 | 1)} party
                      </button>
                    </li>
                  ))}
              </ul>
            </section>
          ))}
          <Satchel view={view} fielded={inSide(0)} pack={packing} setPack={setPacking} party={0} reserved={fitted(packing2, parties.packRoom[1][inSide(1)] ?? 0)} />
          <Satchel view={view} fielded={inSide(1)} pack={packing2} setPack={setPacking2} party={1} reserved={fitted(packing, parties.packRoom[0][inSide(0)] ?? 0)} />
        </div>
      ) : seats ? (
        <Satchel view={view} fielded={chosen.length} pack={packing} setPack={setPacking} />
      ) : null}
      <div className="sp-actions">
        <button
          type="button"
          className="sp-button"
          data-sfx={chosen.length ? "ui_confirm" : "ui_back"}
          onClick={() => {
            if (parties && chosen.length) {
              const pack = fitted(packing, parties.packRoom[0][inSide(0)] ?? 0);
              const pack2 = fitted(packing2, parties.packRoom[1][inSide(1)] ?? 0);
              sendMove({ type: "field", people: chosen, sides: placed, ...(Object.keys(pack).length ? { pack } : {}), ...(Object.keys(pack2).length ? { pack2 } : {}) });
              return;
            }
            const pack = chosen.length ? fitted(packing, e.packRoom?.[chosen.length] ?? 0) : {};
            sendMove({ type: "field", people: chosen, ...(Object.keys(pack).length ? { pack } : {}) });
          }}
        >
          {chosen.length ? `Send ${chosen.length} Scion${chosen.length === 1 ? "" : "s"} on the expedition` : "Decline the seats"}
        </button>
      </div>
    </div>
  );
}

/** Why an option only some can take is on offer: the Job, trait, gear or Tarot it asks for. */
function onlyBecause(rule: string): string {
  const words = (x: string) => x.replace(/_/g, " ");
  const [, kind, id = ""] = rule.split("|")[0]!.split(":");
  const job = Content.JOB_BY_ID.get(id as never)?.name;
  const a = (x: string) => `${/^[aeiou]/i.test(x) ? "an" : "a"} ${x}`;
  if (kind === "job") return `Because ${a(job ?? words(id))} is with you`;
  if (kind === "trait") return `Because someone is ${Content.TRAIT_BY_ID.get(id)?.name ?? words(id)}`;
  if (kind === "wields") return `Because someone carries ${a(Content.ITEM_BASE_BY_ID.get(id)?.name ?? words(id))}`;
  if (kind === "wears") return `Because someone wears ${Content.ITEM_BASE_BY_ID.get(id)?.name ?? words(id)}`;
  if (kind === "cursed") return "Because someone wears cursed gear";
  if (kind === "tarot") return `Because ${Content.TAROT_BY_ID.get(id)?.name ?? words(id)} walks with you`;
  if (kind === "changed" || kind === "change") return "Because one of you is Changed";
  return "Only for some";
}

/**
 * A party vote on an event (§9.4). Where a choice asks someone to step up, the House may name one of its
 * own Scions (Josh, 2026-11-02); left alone, the rule picks, and the card says whom.
 */
/**
 * An each_scion event (§9.4): every Scion of yours in the party chooses for themself, one at a time. Who is
 * choosing now, with their face and their name in their House's colour, and the choice put in their name
 * (Josh 2026-11-10: "For Aelfric" was "cramped and weird looking").
 */
function EachScion({ view, sendMove, picks, options, closed }: { view: SovView; sendMove: (m: SovMove) => void; picks: Record<number, number | null>; options: readonly { id: string; label: string }[]; closed?: readonly number[] }) {
  const me = view.me!;
  const mine = Object.entries(picks).flatMap(([id, v]) => {
    const p = view.people.find((x) => x.id === +id);
    return p && p.host === me ? [{ p, v }] : [];
  });
  const now = mine.find((x) => x.v === null)?.p;
  const ink = (p: (typeof mine)[number]["p"]) => ({ color: inkOf(view.houses[p.host]?.colors) });
  // "Each Scion steps behind the curtain" reads "Aelfric steps behind the curtain" for the one choosing.
  const theirs = (label: string) => (now && /^Each Scion\b/.test(label) ? <><span className="sp-named" style={ink(now)}>{now.name}</span>{label.slice("Each Scion".length)}</> : label);
  return (
    <div className="sp-each">
      {mine.length > 1 ? (
        <ol className="sp-each__who" aria-label="Your Scions choose in turn">
          {mine.map(({ p, v }) => (
            <li key={p.id} className={p === now ? "is-now" : v !== null ? "is-done" : undefined}>
              <ScionFace person={p} view={view} size={28} />
              <span className="sp-named" style={ink(p)}>{p.name}</span>
              <small>{v !== null ? "has chosen" : p === now ? "choosing" : "waits"}</small>
            </li>
          ))}
        </ol>
      ) : null}
      {now ? (
        <section className="sp-each__now" aria-label={`${now.name} chooses`}>
          <header className="sp-each__ask">
            <ScionFace person={now} view={view} size={48} />
            <p>
              What does <span className="sp-named" style={ink(now)}>{now.name}</span> do?
            </p>
          </header>
          <div className="sp-event-vote">
            {options.map((o, i) =>
              closed?.includes(i) ? null : (
                <div key={o.id} className="sp-event-vote__option">
                  <button type="button" className="sp-button" onClick={() => sendMove({ type: "decide", option: i, person: now.id })}>
                    {theirs(o.label)}
                  </button>
                </div>
              ),
            )}
          </div>
        </section>
      ) : null}
    </div>
  );
}

/** A choice's [tags]: what its rule looks for, the one that takes hold now lit (Josh 2026-12-04). */
function EventTags({ rule, held }: { rule: string; held: number | null | undefined }) {
  const tags = ruleTags(rule, held);
  if (!tags.length) return null;
  const at = tags.findIndex((t) => t.on);
  return (
    <span className="sp-event-vote__tags" aria-label="What this choice looks for">
      {tags.map((t, k) => (
        <span
          key={k}
          className={`sp-tag${t.on ? " is-on" : ""}`}
          title={t.on ? `${t.tag}: this is who it falls on.` : at < 0 || k < at ? `${t.tag}: nobody in the party fits this.` : `${t.tag}: used only if nobody fits the one before.`}
        >
          [{t.tag}]
        </span>
      ))}
    </span>
  );
}

function EventVote({ view, sendMove }: { view: SovView; sendMove: (m: SovMove) => void }) {
  const e = view.expedition!;
  const me = view.me!;
  const ev = Content.TRIP_EVENT_BY_ID.get(e.event!.id)!;
  const [named, setNamed] = useState<Record<number, number | undefined>>({});
  const name = (id: number) => view.people.find((p) => p.id === id)?.name ?? `#${id}`;
  const mine = e.party.flatMap((x) => x ?? []).filter((id) => !e.out.includes(id) && view.people.some((p) => p.id === id && p.host === me && p.status === "scion"));
  return (
    <div className="sp-event-vote">
      {ev.options.map((o, i) => {
        // An option only some can take shows only when one of them is in the party, and says why it is there.
        if (e.closed?.includes(i)) return null;
        const auto = e.ahead?.[i] ?? null;
        const can = nominable(o.rule) && mine.length > 0;
        const who = named[i];
        return (
          <div key={o.id} className="sp-event-vote__option">
            <button type="button" className="sp-button" onClick={() => sendMove({ type: "decide", option: i, ...(can && who !== undefined ? { person: who } : {}) })}>
              <Named label={o.label} person={can && who !== undefined ? who : auto} view={view} />
            </button>
            {o.only ? <span className="sp-event-vote__only">{onlyBecause(o.rule)}</span> : null}
            <EventTags rule={o.rule} held={e.held?.[i]} />
            {can ? (
              <label className="sp-event-vote__who">
                Who steps up:{" "}
                <select value={who ?? ""} onChange={(x) => setNamed({ ...named, [i]: x.target.value === "" ? undefined : Number(x.target.value) })}>
                  <option value="">{auto === null ? "leave it to chance" : `leave it to the rule (${name(auto)})`}</option>
                  {mine.map((id) => (
                    <option key={id} value={id}>
                      {name(id)}
                    </option>
                  ))}
                </select>
              </label>
            ) : auto !== null ? (
              <span className="sp-event-vote__who">Falls on {name(auto)}.</span>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
