// The battle sprites (SPEC §14.11): each enemy, boss, summon and hazard is drawn with its pack picture,
// cut by tools/cut-monsters.py into public/sprites/sovereign-pact/enemies/. Scions keep their tokens
// until the LPC sprites come.
import { Content, type ReplayUnit } from "@vibepulse/shared/games/sovereign-pact";

/**
 * The sprite a combatant is drawn with: its own id, else the longest sprite id it begins with (a boss's later form).
 * It faces the other side (Josh 2026-12-04: "enemy models should face right towards the party"): `flip` turns a
 * pack picture drawn facing left to face right, on the enemy side; a summon on the party's side faces the other way.
 */
export function spriteOf(u: Pick<ReplayUnit, "enemy" | "summon" | "hazard"> & { side?: ReplayUnit["side"] }): { url: string; flip: boolean } | null {
  const id = u.enemy ?? u.summon ?? u.hazard;
  if (!id) return null;
  const def = Content.SPRITE_BY_ID.get(id) ?? [...Content.SPRITES].filter((s) => id.startsWith(`${s.id}_`)).sort((a, b) => b.id.length - a.id.length)[0];
  return def ? { url: `${import.meta.env.BASE_URL ?? "./"}sprites/sovereign-pact/enemies/${def.id}.webp`, flip: def.flip !== (u.side === "party") } : null;
}
