// Year orders (Josh 2026-11-03: buildings "don't do much and the resources don't really matter other than
// gold"; upkeep ruled out, "only Year orders"): once a Year, each standing building may be set one of its
// orders, which spends materials (rare ones at level 3) for what the order makes. Content: buildings.json.
import { BUILDING_BY_ID, TRAIT_BY_ID, type BuildingOrder } from "./content.ts";
import { applyEffects } from "./effects.ts";
import { byPct, econ } from "./houses.ts";
import { recordOmen } from "./omens.ts";
import type { SovState } from "./state.ts";

const word = (k: string) => (k === "gold" ? "Gold" : k.split("_").map((w) => w[0]!.toUpperCase() + w.slice(1)).join(" "));
const have = (s: SovState, house: number, k: string) => (k === "gold" ? s.houses[house]!.gold : (s.houses[house]!.stores[k] ?? 0));

export const orderOf = (building: string, order: string): BuildingOrder | undefined => BUILDING_BY_ID.get(building)?.orders?.find((o) => o.id === order);

/** An order that makes gear or consumables (the Forge's, the Workshop's): what a crafting discount lowers. */
const crafts = (o: BuildingOrder) => o.effects.some((e) => "item" in e || "consumable" in e);

/** What an order costs House `house`: Forge-Born's crafting discount on gear and consumables (§5.7; Josh 2026-12-05). */
export function orderCost(s: SovState, house: number, o: BuildingOrder): BuildingOrder["cost"] {
  const pct = crafts(o) ? econ(s.houses[house]!, "craftPct") : 0;
  return pct ? Object.fromEntries(Object.entries(o.cost).map(([k, n]) => [k, Math.max(1, byPct(n ?? 0, pct))])) : o.cost;
}

/** Why House `house` cannot give that order now, or null. */
export function cannotOrder(s: SovState, house: number, building: string, order: string, person?: number, pick?: string): string | null {
  const h = s.houses[house]!;
  const o = orderOf(building, order);
  if (!o) return "That building has no such order.";
  const level = h.buildings[building] ?? 0;
  if (level < o.level) return level ? `That order needs the ${BUILDING_BY_ID.get(building)!.name} at level ${o.level}.` : `Build the ${BUILDING_BY_ID.get(building)!.name} first.`;
  if (h.ordered?.includes(building)) return `The ${BUILDING_BY_ID.get(building)!.name} has had its order this Year.`;
  for (const [k, n] of Object.entries(orderCost(s, house, o))) if (have(s, house, k) < (n ?? 0)) return `That takes ${n} ${word(k)}, and you have ${have(s, house, k)}.`;
  if (pick !== undefined && !(o.effects.some((e) => e.item) && BUILDING_BY_ID.get(building)!.picks?.some((c) => c.id === pick))) return "That order cannot make that.";
  if (o.person) {
    const p = s.people.find((x) => x.id === person);
    if (!p || p.host !== house || (p.status !== "scion" && p.status !== "retired")) return "Choose one of your own Scions.";
    // An order that takes a flaw or Curse away needs one there to take (Josh 2026-12-07).
    const fx = o.effects.find((e) => e.scion?.cleanse)?.scion;
    if (fx) {
      const flaw = p.traits.some((t) => TRAIT_BY_ID.get(t)?.cure === fx.cleanse && !p.blessed?.some((b) => b.id === t));
      const cursedGear = fx.gear?.lift === "curse" && Object.values(p.gear).some((id) => s.items.find((i) => i.id === id)?.cursed);
      if (!flaw && !cursedGear) return `${p.name} has nothing the ${BUILDING_BY_ID.get(building)!.name} can take away.`;
    }
  }
  return null;
}

/** Pays for the order and carries it out; the building is spent for the Year. */
export function giveOrder(s: SovState, house: number, building: string, order: string, person?: number, pick?: string): void {
  const h = s.houses[house]!;
  const o = orderOf(building, order)!;
  // Its item comes from the category picked, or from any the building makes (Josh 2026-12-06).
  const picks = BUILDING_BY_ID.get(building)!.picks;
  const chosen = picks?.find((c) => c.id === pick);
  const effects = picks ? o.effects.map((e) => (e.item ? { ...e, item: { ...e.item, of: chosen ? [chosen.id] : picks.map((c) => c.id) } } : e)) : o.effects;
  for (const [k, n] of Object.entries(orderCost(s, house, o))) {
    if (k === "gold") h.gold -= n ?? 0;
    else h.stores[k] = (h.stores[k] ?? 0) - (n ?? 0);
  }
  (h.ordered ??= []).push(building);
  // Private: a House's orders are its own business, told only to it, as its own events are.
  const who = o.person ? s.people.find((p) => p.id === person)?.name : undefined;
  const what = `${o.name}${chosen ? `: ${chosen.name}` : ""}${who ? `, for ${who}` : ""}`;
  recordOmen(s, `order:${building}`, house, house, `${what}.`, o.text, () => applyEffects(s, effects, house, false, undefined, person));
  (s.notes[house] ??= []).push(`${what} (${BUILDING_BY_ID.get(building)!.name}): ${o.text}`);
}
