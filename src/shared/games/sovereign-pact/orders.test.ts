// Year orders (Josh 2026-11-03: "only Year orders"): once a Year each standing building may be given one
// of its orders, which spends materials for what it makes.
import { describe, expect, it } from "vitest";
import { BUILDINGS, CONSUMABLE_BY_ID, ITEM_BASE_BY_ID, ITEM_BASES, RARE_MATERIALS, TRAIT_BY_ID } from "./content.ts";
import { inCategory } from "./items.ts";
import { sovereignPact as g, type SovMove, type SovState } from "./index.ts";
import { calm, campaign } from "./testing.ts";
import { lastingInjury } from "./state.ts";
import { openYear } from "./year.ts";

const move = (s: SovState, player: string, m: SovMove): SovState => {
  const r = g.applyMove(s, player, m);
  if (!r.ok) throw new Error(r.error);
  return r.state;
};
const error = (s: SovState, player: string, m: SovMove): string => {
  const r = g.applyMove(s, player, m);
  if (r.ok) throw new Error("expected a refusal");
  return r.error;
};
const town = () => {
  const s = calm(campaign(2, 4));
  Object.assign(s.houses[0]!, { gold: 200, stores: { grain: 100, timber: 100, stone: 100, iron: 100, essence: 20 } });
  return s;
};

describe("the Year orders' content", () => {
  it("gives every building an order, and names only real materials, consumables and traits", () => {
    const stores = new Set(["gold", "grain", "timber", "stone", "iron", "essence", ...RARE_MATERIALS.map((m) => m.id)]);
    for (const b of BUILDINGS) {
      expect(b.orders?.length, b.id).toBeGreaterThan(0);
      for (const o of b.orders!) {
        for (const k of Object.keys(o.cost)) expect(stores.has(k), `${b.id}.${o.id} costs ${k}`).toBe(true);
        // A rare material is a level-3 order's.
        if (Object.keys(o.cost).some((k) => RARE_MATERIALS.some((m) => m.id === k))) expect(o.level, `${b.id}.${o.id}`).toBe(3);
        for (const e of o.effects) {
          if (e.consumable) expect(CONSUMABLE_BY_ID.has(e.consumable.id), e.consumable.id).toBe(true);
          const t = e.scion?.blessing?.trait;
          if (t) expect(TRAIT_BY_ID.has(t), t).toBe(true);
          if (e.scion?.who === "champion") expect(o.person, `${b.id}.${o.id} names its Scion`).toBe(true);
        }
      }
    }
  });
});

describe("Year orders", () => {
  it("needs the building at the order's level, spends what it costs, and makes what it makes", () => {
    let s = town();
    expect(error(s, "p1", { type: "order", building: "forge", order: "craft" })).toMatch(/Build the Forge first/);
    s.houses[0]!.buildings.forge = 1;
    expect(error(s, "p1", { type: "order", building: "forge", order: "masterwork" })).toMatch(/at level 2/);
    const items = s.items.filter((i) => i.house === 0).length;
    s = move(s, "p1", { type: "order", building: "forge", order: "craft" });
    expect(s.houses[0]!.stores.iron).toBe(84);
    expect(s.houses[0]!.stores.timber).toBe(100);
    expect(s.items.filter((i) => i.house === 0)).toHaveLength(items + 1);
    expect(s.items.filter((i) => i.house === 0).at(-1)!.tier).toBe(2);
    expect(s.notes[0]!.at(-1)).toMatch(/Craft a Common piece/);
  });

  it("makes a piece of the category picked, and from the building's own categories when none is (Josh 2026-12-06)", () => {
    for (const b of BUILDINGS.filter((x) => x.picks)) for (const c of b.picks!) expect(ITEM_BASES.some((x) => inCategory(x, c.id)), `${b.id} ${c.id}`).toBe(true);
    for (const pick of ["axe", "heavy", "shield"]) {
      let s = town();
      s.houses[0]!.buildings.forge = 1;
      s = move(s, "p1", { type: "order", building: "forge", order: "craft", pick });
      expect(inCategory(ITEM_BASE_BY_ID.get(s.items.at(-1)!.base)!, pick)).toBe(true);
      expect(s.notes[0]!.at(-1)).toMatch(/Craft a Common piece: /);
    }
    let s = town();
    s.houses[0]!.buildings.forge = 1;
    expect(error(s, "p1", { type: "order", building: "forge", order: "craft", pick: "ring" })).toMatch(/cannot make that/);
    s.houses[0]!.buildings.workshop = 1;
    expect(error(s, "p1", { type: "order", building: "workshop", order: "bombs", pick: "axe" })).toMatch(/cannot make that/);
    // Unpicked, the Forge never makes an accessory, and the Jeweler makes nothing else, for Essence.
    for (let seed = 0; seed < 12; seed++) {
      s = town();
      s.rng = seed * 7919 + 13;
      Object.assign(s.houses[0]!.buildings, { forge: 1, jeweler: 1 });
      s = move(s, "p1", { type: "order", building: "forge", order: "craft" });
      expect(ITEM_BASE_BY_ID.get(s.items.at(-1)!.base)!.slot).not.toBe("acc");
      s = move(s, "p1", { type: "order", building: "jeweler", order: "set" });
      expect(ITEM_BASE_BY_ID.get(s.items.at(-1)!.base)!.slot).toBe("acc");
      expect(s.houses[0]!.stores.essence).toBe(16);
    }
  });

  it("gives each building one order a Year", () => {
    let s = town();
    s.houses[0]!.buildings.workshop = 2;
    s = move(s, "p1", { type: "order", building: "workshop", order: "bombs" });
    expect(s.houses[0]!.consumables?.firebomb).toBe(2);
    expect(error(s, "p1", { type: "order", building: "workshop", order: "traps" })).toMatch(/had its order this Year/);
    s.year += 1;
    openYear(s);
    s = move(s, "p1", { type: "order", building: "workshop", order: "traps" });
    expect(s.houses[0]!.consumables).toMatchObject({ caltrops: 2, net: 1 });
  });

  it("falls on the Scion the House names, and only its own", () => {
    let s = town();
    s.houses[0]!.buildings.training_ground = 1;
    const mine = s.people.find((p) => p.host === 0 && p.status === "scion")!;
    const theirs = s.people.find((p) => p.host === 1 && p.status === "scion")!;
    expect(error(s, "p1", { type: "order", building: "training_ground", order: "drill" })).toMatch(/your own Scions/);
    expect(error(s, "p1", { type: "order", building: "training_ground", order: "drill", person: theirs.id })).toMatch(/your own Scions/);
    s = move(s, "p1", { type: "order", building: "training_ground", order: "drill", person: mine.id });
    expect(s.people.find((p) => p.id === mine.id)!.xp).toBeGreaterThan(mine.xp);
  });

  it("refuses an order the House cannot pay for, rare materials included", () => {
    const s = town();
    s.houses[0]!.buildings.forge = 3;
    expect(error(s, "p1", { type: "order", building: "forge", order: "wyrmforge" })).toMatch(/1 Wyrmbone, and you have 0/);
  });
});

describe("every Year order (Josh 2026-12-06: \"Audit all of these to see they actually work\")", () => {
  it("changes the House, its Scions, its items or the city beyond what it costs", () => {
    for (const b of BUILDINGS) {
      for (const o of b.orders!) {
        const s = calm(campaign(2, 4));
        const h = s.houses[0]!;
        Object.assign(h, { gold: 500, stores: { grain: 100, timber: 100, stone: 100, iron: 100, essence: 50, ...Object.fromEntries(RARE_MATERIALS.map((m) => [m.id, 5])) } });
        h.buildings[b.id] = 3;
        s.doom = 10;
        const mine = s.people.filter((p) => p.host === 0 && p.status === "scion");
        for (const p of mine) p.sanity = 1;
        mine[0]!.injuries.push(lastingInjury("head_concussion", 2));
        mine[0]!.traits.push("craven", "frail", "cursed_hunger");
        // What the House would hold had the order only been paid for.
        const paid = JSON.parse(JSON.stringify(s)) as typeof s;
        for (const [k, n] of Object.entries(o.cost)) {
          if (k === "gold") paid.houses[0]!.gold -= n ?? 0;
          else paid.houses[0]!.stores[k] = (paid.houses[0]!.stores[k] ?? 0) - (n ?? 0);
        }
        const after = move(s, "p1", { type: "order", building: b.id, order: o.id, ...(o.person ? { person: mine[0]!.id } : {}) });
        const pick = (x: SovState) => JSON.stringify({ house: { ...x.houses[0]!, ordered: undefined }, people: x.people, items: x.items, doom: x.doom, accord: x.accord });
        expect(pick(after), `${b.id}.${o.id}`).not.toBe(pick(paid));
      }
    }
  });
});

describe("Forge-Born's crafting discount (Josh 2026-12-05)", () => {
  it("takes 15% off the Forge's and Workshop's orders, shows the lower price, and leaves other orders alone", () => {
    let s = town();
    s.houses[0]!.traits = ["forge_born"];
    s.houses[0]!.buildings = { forge: 1, workshop: 1, farm: 1 };
    const builds = g.view(s, "p1").mine!.builds;
    const order = (b: string, o: string) => builds.find((x) => x.id === b)!.orders.find((x) => x.id === o)!;
    // Craft a Common piece: 15 Iron and 5 Timber, less 15%.
    expect(order("forge", "craft").cost).toEqual({ iron: 14 });
    expect(order("workshop", "bombs").cost).toEqual({ timber: 7, iron: 3 });
    expect(order("farm", "farm_nightshift").cost).toEqual({ gold: 10 });
    s = move(s, "p1", { type: "order", building: "forge", order: "craft" });
    expect(s.houses[0]!.stores.iron).toBe(86);
    expect(s.houses[0]!.stores.timber).toBe(100);
  });
});

describe("orders that take a flaw or Curse away (Josh 2026-12-07)", () => {
  const setup = () => {
    const s = town();
    s.houses[0]!.buildings = { training_ground: 2, infirmary: 2, chapel: 2 };
    const p = s.people.find((x) => x.host === 0 && x.status === "scion")!;
    return { s, p };
  };
  it("the Training Ground breaks a bad habit and the Infirmary treats a weakness", () => {
    const { s, p } = setup();
    p.traits.push("craven", "frail");
    let after = move(s, "p1", { type: "order", building: "training_ground", order: "unlearn", person: p.id });
    let q = after.people.find((x) => x.id === p.id)!;
    expect(q.traits).not.toContain("craven");
    expect(q.traits).toContain("frail");
    after = move(after, "p1", { type: "order", building: "infirmary", order: "treat", person: p.id });
    q = after.people.find((x) => x.id === p.id)!;
    expect(q.traits).not.toContain("frail");
  });
  it("an Exorcism lifts a Curse and the curse on what the Scion wears", () => {
    const { s, p } = setup();
    p.traits.push("cursed_hunger");
    const ring = ITEM_BASES.find((b) => b.type === "accessory")!;
    const item: SovState["items"][number] = { id: 9999, base: ring.id, tier: 2, ilvl: 1, house: 0, cursed: true };
    s.items.push(item);
    p.gear.acc1 = item.id;
    const after = move(s, "p1", { type: "order", building: "chapel", order: "exorcise", person: p.id });
    expect(after.people.find((x) => x.id === p.id)!.traits).not.toContain("cursed_hunger");
    expect(after.items.find((i) => i.id === 9999)!.cursed).toBeUndefined();
  });
  it("refuses a Scion with nothing to take away", () => {
    const { s, p } = setup();
    p.traits = p.traits.filter((t) => !TRAIT_BY_ID.get(t)?.cure);
    expect(error(s, "p1", { type: "order", building: "training_ground", order: "unlearn", person: p.id })).toMatch(/has nothing the Training Ground can take away/);
  });
});
