// Scripted bosses (§10.10, §14.6): a boss is an enemy plus phases. Each phase is entered once, in order,
// when its condition holds: new gambits and Speed, adds onto E1–E3, a dispel of the party's buffs,
// Parts regrown, statuses on itself, or flight. The party deploys at CT 30; never an Ambush or Surprise.
import { BOSS_BY_ID, ENEMY_BY_ID, type BossAdds, type BossDef } from "../content.ts";
import { TUNING } from "../tuning.ts";
import { enemyCombatant, newBattle } from "./build.ts";
import { holds } from "./conditions.ts";
import { partMods, partsOf } from "./enemyparts.ts";
import { isFree } from "./grid.ts";
import { kill } from "./injury.ts";
import { end } from "./battle.ts";
import { addStatus, meta, removeStatus } from "./status.ts";
import { layTerrain } from "./terrain.ts";
import { COLS, ROWS, type Battle, type Combatant } from "./types.ts";

const B = TUNING.enemies.bosses;

/** The boss def behind a combatant, if it is one. */
export const bossDef = (u: Combatant): BossDef | undefined => (u.enemy ? BOSS_BY_ID.get(u.enemy) : undefined);

/** The next free combatant id below the Parts' range (1000 and up). */
const nextId = (b: Battle) => Math.max(100, ...b.units.filter((u) => u.partOf === undefined).map((u) => u.id)) + 1;

/** Rows from the middle out, for placing adds. */
const MIDDLE_OUT = Array.from({ length: ROWS }, (_, r) => r).sort((x, y) => Math.abs(x + 0.5 - ROWS / 2) - Math.abs(y + 0.5 - ROWS / 2) || x - y);

/** Whether at least one of `adds` would find room on the enemy grid. */
export function roomFor(b: Battle, adds: BossAdds): boolean {
  const def = ENEMY_BY_ID.get(adds.spawn[0]!)!;
  return Array.from({ length: COLS }, (_, c) => c).some((c) => MIDDLE_OUT.some((r) => isFree(b, "enemy", c, r, def.size)));
}

/** Puts a boss's adds on the enemy grid: their column first, then the others, middle rows first. Those with no room do not come. */
export function spawnAdds(b: Battle, boss: Combatant, adds: BossAdds, scale = false): Combatant[] {
  const big = !!boss.mods.bigParty;
  const count = (adds.count ?? adds.spawn.length) * (scale && big ? B.bigParty.addsMult : 1);
  const col = Number(adds.at.slice(1)) - 1;
  const cols = [col, ...Array.from({ length: COLS }, (_, c) => c).filter((c) => c !== col)];
  const out: Combatant[] = [];
  for (let i = 0; i < Math.round(count); i++) {
    const def = ENEMY_BY_ID.get(adds.spawn[i % adds.spawn.length]!)!;
    const spot = cols.flatMap((c) => MIDDLE_OUT.map((r) => [c, r] as const)).find(([c, r]) => isFree(b, "enemy", c, r, def.size));
    if (!spot) break;
    const u = enemyCombatant(def, { id: nextId(b), level: boss.level, col: spot[0], row: spot[1] });
    if (!u.tags.includes("add")) u.tags.push("add");
    if (big) u.mods.bigParty = 1;
    b.units.push(u, ...partsOf(u, def));
    out.push(u);
  }
  if (out.length) b.events.push({ t: "summon", unit: boss.id, summon: out[0]!.enemy!, ids: out.map((u) => u.id) });
  return out;
}

/** A boss fight: the party at CT 30, the boss at its level centered on the grid with its Parts and opening adds. */
export function bossBattle(seed: number, party: Combatant[], id: string, level: number): Battle {
  const def = BOSS_BY_ID.get(id);
  if (!def) throw new Error(`unknown boss ${id}`);
  const row = Math.floor((ROWS - def.size[1]) / 2);
  const col = Math.min(COLS - def.size[0], def.at ? Number(def.at.slice(1)) - 1 : 0);
  const boss = enemyCombatant(def, { id: 101, level, col, row, ct: B.ct });
  boss.phase = 0;
  if (def.parts?.length) boss.mods.noMove = 1;
  const big = party.length > B.bigParty.over;
  const solo = !def.adds?.length;
  if (big) bigger(boss, solo ? (party.length - B.bigParty.over) * B.bigParty.soloHpPerScion : B.bigParty.hpPct);
  for (const u of party) u.ct = B.ct;
  const b = newBattle(seed, [...party, boss, ...partsOf(boss, def)]);
  layTerrain(b, seed, def.pool);
  for (const s of def.start ?? []) addStatus(b, boss, s.id, s.ticks);
  // A boss alone against a big party acts twice as often, all battle, and hits harder for each Scion over (Josh 2026-12-06).
  if (big && solo) {
    addStatus(b, boss, "quickened", 0);
    boss.mods.damagePct = (boss.mods.damagePct ?? 0) + (party.length - B.bigParty.over) * B.bigParty.soloDamagePerScion;
  }
  for (const adds of def.adds ?? []) for (const u of spawnAdds(b, boss, adds, true)) u.ct = B.ct;
  b.events.push({ t: "say", unit: boss.id, line: "open" });
  return b;
}

/** A boss against a big party (more than `bigParty.over` Scions): more HP, and it remembers to bring more of everything. */
function bigger(boss: Combatant, hpPct: number = B.bigParty.hpPct): void {
  boss.mods.bigParty = 1;
  boss.maxHp = Math.round(boss.maxHp * (1 + hpPct / 100));
  boss.hp = boss.maxHp;
}

/** The adds standing beside `boss`: not its Parts, hazards or itself. */
const addsOf = (b: Battle, boss: Combatant) => b.units.filter((x) => !x.dead && x.side === boss.side && x.tags.includes("add"));

/** Against a big party, a boss down to its last add calls its opening adds once more (Josh: "he needed reinforcements"). */
function reinforce(b: Battle, u: Combatant, def: BossDef): void {
  if (!u.mods.bigParty || u.flags.includes("reinforced") || !def.adds?.length || addsOf(b, u).length > 1) return;
  u.flags.push("reinforced");
  for (const adds of def.adds) spawnAdds(b, u, adds, true);
}

/** Enters every phase whose condition now holds, in order, for each living boss; and says the death line once. */
export function bossPhases(b: Battle): void {
  for (const u of b.units) {
    const def = bossDef(u);
    if (!def || u.phase === undefined || u.partOf !== undefined) continue;
    if (u.dead) {
      if (!u.flags.includes("said_death") && !u.flags.includes("fled") && !u.flags.includes("risen")) {
        u.flags.push("said_death");
        b.events.push({ t: "say", unit: u.id, line: "death" });
      }
      continue;
    }
    while (u.phase < def.phases.length && !u.dead && holds(b, u, def.phases[u.phase]!.at)) enterPhase(b, u, def, u.phase++);
    if (!u.dead && !b.outcome) reinforce(b, u, def);
  }
}

function enterPhase(b: Battle, u: Combatant, def: BossDef, i: number): void {
  const p = def.phases[i]!;
  b.events.push({ t: "phase", unit: u.id, phase: i + 1 });
  b.events.push({ t: "say", unit: u.id, line: i + 1 });
  if (p.flee) {
    u.flags.push("fled");
    b.events.push({ t: "flee", unit: u.id });
    kill(b, u);
    return;
  }
  if (p.kneel) {
    u.flags.push("knelt");
    b.events.push({ t: "kneel", unit: u.id });
    end(b, "victory");
    return;
  }
  if (p.dispel)
    for (const t of b.units.filter((x) => x.side !== u.side && !x.dead))
      for (const s of t.statuses.filter((x) => meta(x.id).kind === "buff" && !meta(x.id).fixed)) removeStatus(b, t, s.id);
  if (p.rise && rise(b, u, p.rise)) return;
  u.gambits = p.gambits;
  if (p.speed) u.speed = p.speed;
  // A new phase breaks off whatever the boss was charging.
  delete u.charge;
  if (p.regrow)
    for (const part of b.units.filter((x) => x.partOf === u.id && x.dead)) {
      Object.assign(part, { dead: false, hp: part.maxHp, statuses: [] });
      partMods(u, part, -1);
      u.lost = (u.lost ?? []).filter((a) => !part.disables?.includes(a));
    }
  for (const id of p.clear ?? []) removeStatus(b, u, id);
  for (const s of p.statuses ?? []) addStatus(b, u, s.id, s.ticks);
  if (p.weak) u.weak = p.weak;
  if (p.affinity) u.affinity = { ...p.affinity };
  if (p.transform) transform(b, u, p.transform.from, p.transform.into);
  if (p.adds) spawnAdds(b, u, p.adds, true);
}

/** The boss leaves and `into` takes the field where it fits, its column first, middle rows first. False if there is no room. */
function rise(b: Battle, boss: Combatant, into: string): boolean {
  const def = BOSS_BY_ID.get(into)!;
  const col = Math.min(COLS - def.size[0], def.at ? Number(def.at.slice(1)) - 1 : 0);
  const cols = [col, ...Array.from({ length: COLS - def.size[0] + 1 }, (_, c) => c).filter((c) => c !== col)];
  boss.dead = true; // its own cells do not block the new form
  const spot = cols.flatMap((c) => MIDDLE_OUT.filter((r) => r + def.size[1] <= ROWS).map((r) => [c, r] as const)).find(([c, r]) => isFree(b, "enemy", c, r, def.size));
  boss.dead = false;
  if (!spot) return false;
  boss.flags.push("risen");
  kill(b, boss);
  const u = enemyCombatant(def, { id: nextId(b), level: boss.level, col: spot[0], row: spot[1], ct: boss.ct });
  u.phase = 0;
  if (def.parts?.length) u.mods.noMove = 1;
  if (boss.mods.bigParty) bigger(u);
  b.units.push(u, ...partsOf(u, def));
  for (const s of def.start ?? []) addStatus(b, u, s.id, s.ticks);
  b.events.push({ t: "rise", unit: boss.id, into: u.id });
  b.events.push({ t: "say", unit: u.id, line: "open" });
  return true;
}

/** One living `from` add turns into `into` on its own column; nothing happens if there is none or no room. */
function transform(b: Battle, boss: Combatant, from: string, into: string): void {
  const thrall = b.units.find((x) => !x.dead && x.side === boss.side && x.enemy === from);
  if (!thrall) return;
  thrall.flags.push("transformed");
  kill(b, thrall);
  spawnAdds(b, boss, { spawn: [into], count: 1, at: (["E1", "E2", "E3"] as const)[thrall.col]! });
}

/** A boss that fled the field (the fight is won, the boss lives on). */
export const fled = (u: Combatant): boolean => u.flags.includes("fled");
