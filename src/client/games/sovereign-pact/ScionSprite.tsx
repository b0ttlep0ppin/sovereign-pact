// Scion sprites (SPEC §15.1): each Scion assembled from the LPC generator's pieces (tools/cut-scions.py),
// the body and head by sex and age, a hair style and colors read from who they are, and an outfit by
// Job: armor, a hat, a weapon, and a cape and shield in their House's colors. The pieces are recolored
// once each and stacked into one sheet per Scion, cached; a sprite shows one row of it.
import { HAIR_COLORS as HAIR_ALL_COLORS, HAIR_LONG, HAIR_SHORT, styleOf, type SovView } from "@vibepulse/shared/games/sovereign-pact";
import { useEffect, useState, type CSSProperties } from "react";
import { HERALDRY_COLORS } from "./Emblem";
import LAYERS from "./scion-layers.json";
import "./ScionSprite.css";

type Person = SovView["people"][number];
type Slot =
  | "body" | "head" | "hair" | "beard" | "legs" | "feet" | "shirt" | "armor" | "tabard" | "belt" | "shoulders" | "arms" | "wrists" | "gloves"
  | "neck" | "face" | "cape" | "capetrim" | "hat" | "crest" | "weapon" | "shield";
/**
 * A sheet row: idle facing down (the portrait), idle facing left (toward the enemy), four attacks, and the
 * fall. The chant is the spellcast's raised-hands frames, swayed back and forth while a spell charges.
 */
export type Anim = "portrait" | "idle" | "slash" | "thrust" | "spellcast" | "shoot" | "hurt" | "chant";
const ROW: Record<Anim, number> = { portrait: 0, idle: 1, slash: 2, thrust: 3, spellcast: 4, shoot: 5, hurt: 6, chant: 4 };
/** The first frame an animation plays from (the chant starts with the hands already up). */
const START: Partial<Record<Anim, number>> = { chant: 2 };
/** Milliseconds a frame shows. */
const FRAME_MS: Partial<Record<Anim, number>> = { idle: 400, chant: 220 };
const CELL = LAYERS.cell;
const COLS = Math.max(...LAYERS.frames);
export const FRAMES: Record<Anim, number> = { portrait: 1, idle: LAYERS.frames[1]!, slash: LAYERS.frames[2]!, thrust: LAYERS.frames[3]!, spellcast: LAYERS.frames[4]!, shoot: LAYERS.frames[5]!, hurt: LAYERS.frames[6]!, chant: 4 };

/** Every helmet: what a crest sits on, and what a Helm item keeps when the Job already wears one. */
export const HELMS = new Set(["mail", "nasal", "armet", "armet_simple", "barbarian", "barbarian_nasal", "barbarian_viking", "barbuta", "bascinet", "close", "flattop", "greathelm", "kettle", "legion", "morion", "norman", "pointed", "spangenhelm", "spangenhelm_viking", "sugarloaf"]);

/**
 * What each Job wears and carries; the advanced Jobs dress like the base Job nearest them. Where a slot
 * lists several pieces, each Scion is given one of them ("" is none), the same one every time: two
 * Knights of one House share its colors but not their helms.
 */
const OUTFIT: Record<string, Partial<Record<Slot, string | readonly string[]>>> = {
  recruit: { shirt: "tshirt", belt: ["", "leather"] },
  soldier: {
    armor: ["chainmail", "chainmail", "legion"],
    tabard: ["tabard", "tabard", ""],
    belt: "leather",
    hat: ["kettle", "norman", "nasal", "spangenhelm", "morion", "mail", "barbarian_nasal", "legion", "pointed"],
    wrists: ["", "bracers"],
    weapon: "sword",
    shield: "heater",
    cape: "solid",
  },
  knight: {
    armor: "plate",
    arms: "plate",
    gloves: "gloves",
    shoulders: ["pauldrons", "legion", "pauldrons"],
    hat: ["armet", "armet_simple", "bascinet", "close", "greathelm", "barbuta", "sugarloaf", "flattop"],
    crest: ["plumage", "plumage_centurion", "", "wings", "plumage", "crest_centurion"],
    weapon: "sword",
    shield: "heater",
    cape: "solid",
    capetrim: ["trim", ""],
  },
  magus: { shirt: "longsleeve", hat: ["wizard", "wizard_trim", "wizard_moon"], belt: ["robe", "sash"], neck: ["amulet_star", "capeclip", ""], weapon: "staff", cape: "solid" },
  soothsayer: {
    shirt: "longsleeve",
    hat: ["hood", "sack_hood", "hood"],
    neck: ["amulet_cross", "charm_star", "necklace_beaded_small"],
    wrists: ["lace", "cuffs"],
    belt: "sash_narrow",
    face: ["", "", "halfmoon"],
    weapon: "staff",
  },
  vagabond: { armor: "gambeson", hat: "hood", belt: ["double", "leather"], wrists: "bracers", face: ["", "", "", "eyepatch"], cape: ["tattered", ""], weapon: "bow" },
  pugilist: { shirt: "sleeveless", hat: ["kerchief", "bandana", "thick", "tied"], wrists: ["cuffs", "bracers"], belt: ["sash", "obi", "waistband"] },
  minstrel: { shirt: "tshirt", hat: ["cavalier", "bonnie", "leather_cap"], neck: ["cravat", "jabot", "capetie"], belt: "sash", weapon: "dagger", cape: "solid" },
  gambler: { shirt: "longsleeve", hat: ["tricorne", "tricorne_stitched", "tricorne_captain", "bicorne"], neck: ["jabot", "cravat", ""], shoulders: ["", "epaulets"], face: ["", "", "eyepatch"], belt: "leather", weapon: "crossbow" },
  ravager: {
    armor: "chainmail",
    hat: ["barbarian", "barbarian_viking", "spangenhelm_viking", "barbarian_nasal"],
    crest: ["horns_short", "horns_upward", "", ""],
    shoulders: ["", "pauldrons"],
    wrists: "bracers",
    belt: "double",
    weapon: "sword",
    cape: "tattered",
  },
  sword_saint: { shirt: "longsleeve", hat: ["tied", "hairtie", "thick", ""], belt: "obi", shoulders: ["mantal", ""], wrists: "cuffs", weapon: "sword", cape: "solid" },
  abjurer: { shirt: "longsleeve", hat: "hood", shoulders: "mantal", neck: ["amulet_cross", "capeclip"], belt: "robe", weapon: "staff", cape: "solid", capetrim: "trim" },
  conjurer: { shirt: "longsleeve", hat: ["wizard_moon", "wizard_trim"], neck: ["necklace_beaded_small", "amulet_star"], belt: "sash", weapon: "staff" },
  tinkerer: { armor: "doublet", hat: ["leather_cap", ""], face: ["glasses", "glasses", ""], gloves: "gloves", belt: "double", weapon: "crossbow" },
  alterer: { shirt: "tshirt", hat: ["sack_hood", "sack_hood", "thick_rune"], face: ["mask", ""], neck: "charm_star", belt: "waistband", weapon: "staff" },
};
/** The metal each Job's armor is worked in, one per Scion (the generator's metal palette). */
const METALS: Record<string, readonly string[]> = {
  soldier: ["steel", "iron"],
  knight: ["steel", "silver", "steel"],
  ravager: ["iron", "bronze", "iron"],
  tinkerer: ["brass", "copper"],
};
/** The attack a Job's weapon swings with. */
const ATTACK: Record<string, Anim> = { sword: "slash", longsword: "slash", mace: "slash", axe: "slash", greataxe: "slash", maul: "slash", dagger: "slash", spear: "thrust", staff: "spellcast", bow: "shoot", crossbow: "shoot" };

const SKINS = ["light", "amber", "olive", "taupe", "bronze", "brown", "black"];
/** The colors a young Scion is born with; the old go gray or white. */
const HAIR_COLORS = HAIR_ALL_COLORS.filter((c) => c !== "gray" && c !== "white");

/** A small stable hash: the same Scion always gets the same look. */
function hash(n: number, salt: number): number {
  let x = (n * 2654435761 + salt * 40503) >>> 0;
  x ^= x >>> 15;
  x = Math.imul(x, 2246822519) >>> 0;
  x ^= x >>> 13;
  return x >>> 0;
}
const pick = <T,>(xs: readonly T[], n: number, salt: number): T => xs[hash(n, salt) % xs.length]!;

export interface ScionLook {
  /** Who they are, for the pieces their Job lets each Scion choose among. */
  seed: number;
  sex: "m" | "f";
  skin: string;
  hair: string;
  hairColor: string;
  beard?: string;
  elderly: boolean;
  job: string;
  colors: [string, string];
  /** What they wear, when it is known: it replaces their Job's outfit piece by piece ("" is bare). */
  kit?: Partial<Record<"weapon" | "shield" | "hat" | "armor" | "off", string>>;
  /** Bareheaded: no hat, hood or helm (restyled so). */
  bare?: boolean;
  /** The weapon's quality (1 Crude … 5 Relic) and whether it is a named one: its metal and glow. */
  arms?: { tier: number; named?: true };
}

/** Light armor drawn as clothing, dyed leather brown, rather than worked metal: a buttoned doublet, or an
 * open gambeson (Josh 2026-11-03: "the leather jerkins kinda look like shit, maybe use like coat or other
 * clothing types"; the generator's coats are share-alike only). */
const LEATHERN = new Set(["doublet", "gambeson"]);

/**
 * The sprite piece each item base is drawn with (DECISIONS 8aj, 8bt). The LPC set's axes, spears and
 * hammers are share-alike only, so the cutter paints them onto the staff and mace (tools/cut-scions.py).
 */
export const KIT: Record<string, ["weapon" | "shield" | "hat" | "armor", string]> = {
  sword: ["weapon", "sword"],
  greatsword: ["weapon", "longsword"],
  greataxe: ["weapon", "greataxe"],
  axe: ["weapon", "axe"],
  mace: ["weapon", "mace"],
  maul: ["weapon", "maul"],
  spear: ["weapon", "spear"],
  staff: ["weapon", "staff"],
  knife: ["weapon", "dagger"],
  throwing_knives: ["weapon", "dagger"],
  knuckles: ["weapon", "knuckles"],
  claws: ["weapon", "claws"],
  instrument: ["weapon", ""],
  bow: ["weapon", "bow"],
  crossbow: ["weapon", "crossbow"],
  buckler: ["shield", "round"],
  heater_shield: ["shield", "heater"],
  tower_shield: ["shield", "scutum"],
  hood: ["hat", "hood"],
  coif: ["hat", "mail"],
  helm: ["hat", "nasal"],
  jerkin: ["armor", "doublet"],
  hauberk: ["armor", "chainmail"],
  plate: ["armor", "plate"],
};

/** The sprite pieces a Scion's worn gear calls for: weapon and armor always (bare when none), a shield or helm when worn. */
type SeenItem = { id: number; base: string; tier?: number; named?: string };

/** The quality of the weapon a Scion holds (main hand first), for its metal: none when bare-handed. */
export function armsOf(gear: Person["gear"], items: readonly SeenItem[]): ScionLook["arms"] {
  for (const slot of ["main", "off"] as const) {
    const item = gear?.[slot] === undefined ? undefined : items.find((i) => i.id === gear[slot]);
    if (item && KIT[item.base]?.[0] === "weapon" && KIT[item.base]![1]) return { tier: item.tier ?? 2, ...(item.named ? { named: true as const } : {}) };
  }
  return undefined;
}

export function kitOf(gear: Person["gear"], items: readonly SeenItem[]): ScionLook["kit"] {
  // No shield unless one is carried (Josh 2026-12-02), whatever the Job would wear.
  const kit: NonNullable<ScionLook["kit"]> = { weapon: "", armor: "", shield: "" };
  for (const slot of ["main", "off", "head", "body"] as const) {
    const item = gear?.[slot] === undefined ? undefined : items.find((i) => i.id === gear[slot]);
    const piece = item ? KIT[item.base] : undefined;
    // The main hand's weapon wins; a second one in the off hand is drawn in the other hand (Josh 2026-12-05).
    if (piece && piece[0] === "weapon" && kit.weapon) {
      if (slot === "off" && piece[1]) kit.off = piece[1];
    } else if (piece) kit[piece[0]] = piece[1];
  }
  return kit;
}

/**
 * How a Scion looks: read from who they are (their id, sex and age), their Job and their House's colors,
 * and, given the items the view holds, the gear they wear.
 */
/** How they were born to look, before any restyling: the same person always rolls the same. */
export function bornLook(p: Pick<Person, "id" | "sex" | "age">): { hair: string; hairColor: string; beard?: string } {
  const long = p.sex === "f" ? hash(p.id, 3) % 5 !== 0 : hash(p.id, 3) % 6 === 0;
  return {
    hair: pick(long ? HAIR_LONG : HAIR_SHORT, p.id, 2),
    hairColor: p.age >= 55 ? (hash(p.id, 4) % 2 ? "gray" : "white") : pick(HAIR_COLORS, p.id, 4),
    ...(p.sex === "m" && hash(p.id, 5) % 5 < 2 ? { beard: pick(["trimmed", "medium"], p.id, 6) } : {}),
  };
}

export function lookOf(p: Pick<Person, "id" | "sex" | "age" | "job" | "status"> & { gear?: Person["gear"]; look?: readonly string[] }, colors: readonly string[] | undefined, items?: readonly SeenItem[]): ScionLook {
  const arms = items && p.gear && p.status !== "recruit" ? armsOf(p.gear, items) : undefined;
  const elderly = p.age >= 55;
  const born = bornLook(p);
  const chosen = styleOf({ look: [...(p.look ?? [])] });
  const beard = chosen.beard === undefined ? born.beard : chosen.beard === "none" || p.sex !== "m" ? undefined : chosen.beard;
  return {
    seed: p.id,
    sex: p.sex,
    skin: pick(SKINS, p.id, 1),
    hair: chosen.hair ?? born.hair,
    hairColor: chosen.hair_color ?? born.hairColor,
    ...(beard ? { beard } : {}),
    ...(chosen.headwear === "off" ? { bare: true } : {}),
    elderly,
    job: p.status === "recruit" ? "recruit" : (p.job ?? "recruit"),
    colors: [HERALDRY_COLORS.get(colors?.[0] ?? "") ?? "#6b5a3a", HERALDRY_COLORS.get(colors?.[1] ?? "") ?? "#8a8a8a"],
    ...(items && p.gear && p.status !== "recruit" ? { kit: kitOf(p.gear, items) } : {}),
    ...(arms ? { arms } : {}),
  };
}

/** Jobs who wear a vestment over mail: the casters and the Soothsayer's kin. */
const VESTED = new Set(["magus", "soothsayer", "abjurer", "conjurer", "alterer", "minstrel"]);

/** Salts for each slot's pick, so one Scion's helm does not decide their crest. */
const SALT: Partial<Record<Slot, number>> = { hat: 11, crest: 12, shoulders: 14, belt: 15, neck: 16, face: 17, wrists: 18, tabard: 19, capetrim: 20, cape: 21 };

/** Their Job's outfit, one piece per slot, with what they wear laid over it. */
/** Weapons worn on the fists (Josh 2026-12-05): drawn as metal gauntlets in the weapon's metal, with no weapon in hand. */
const FISTS = new Set(["knuckles", "claws"]);

const outfitOf = (look: ScionLook): Partial<Record<Slot, string>> => {
  const job = OUTFIT[look.job] ?? OUTFIT.recruit!;
  const out: Partial<Record<Slot, string>> = {};
  for (const [slot, piece] of Object.entries(job) as [Slot, string | readonly string[]][]) {
    const one = typeof piece === "string" ? piece : pick(piece, look.seed, SALT[slot] ?? 10);
    if (one) out[slot] = one;
  }
  const jobArmor = out.armor;
  for (const [slot, piece] of Object.entries(look.kit ?? {}) as [Slot, string][]) {
    if ((slot as string) === "off") continue;
    // A light hood on a Pugilist is tied as a kerchief (Josh 2026-11-02): the hood is the Vagabond's.
    if (slot === "hat" && piece === "hood" && look.job === "pugilist") out.hat = "kerchief";
    // A Helm keeps the helmet the Job already wears, and a Hood the Job's own cloth hat (a Magus's
    // wizard hat, a Gambler's tricorne); a Coif or Helm on a bare or cloth head is drawn as it is.
    else if (slot === "hat" && piece === "nasal" && out.hat && HELMS.has(out.hat)) continue;
    else if (slot === "hat" && piece === "hood" && out.hat && !HELMS.has(out.hat)) continue;
    // A Jerkin keeps the leathers the Job already wears (a Vagabond's open gambeson).
    else if (slot === "armor" && LEATHERN.has(piece) && jobArmor && LEATHERN.has(jobArmor)) continue;
    else if (slot === "weapon" && FISTS.has(piece)) {
      delete out.weapon;
      out.gloves = "gloves";
    } else if (piece) out[slot] = piece;
    // Bare-handed, unarmored or without a shield: none drawn; a helmless head keeps its Job's hat.
    else if (slot === "weapon" || slot === "armor" || slot === "shield") delete out[slot];
    // Out of their Job's armor, they are out of its plate arms and metal shoulders too.
    if (slot === "armor" && piece !== jobArmor) {
      delete out.arms;
      if (out.shoulders === "legion") delete out.shoulders;
    }
  }
  // Out of armor and with no shirt of their Job's, they wear their small clothes (Josh 2026-11-03:
  // "this recruit seems nude lol").
  if (!out.armor && !out.shirt) out.shirt = "tshirt";
  // A caster in mail wears their House's vestment over it.
  if (out.armor === "chainmail" && VESTED.has(look.job)) out.tabard = "tabard";
  if (look.bare) delete out.hat;
  // A crest sits on a helmet; with a hood or a bare head it stays home.
  if (!out.hat || !HELMS.has(out.hat)) delete out.crest;
  if (out.cape !== "solid") delete out.capetrim;
  return out;
};

export const attackOf = (look: ScionLook): Anim => ATTACK[outfitOf(look).weapon ?? ""] ?? "thrust";

/** The ability the way the content describes it, as far as the animation cares. */
export interface Action {
  kind?: string;
  reach?: string;
}

/**
 * What a Scion does on screen when they use `action`: a spell, a heal or a song is cast; a ranged attack
 * is shot (a staff or a bare hand throws it); a melee one is swung with their weapon, a staff thrust.
 * An unknown action (an item, a plain move) is the weapon's own attack.
 */
export function animFor(look: ScionLook, action: Action | undefined): Anim {
  const weapon = outfitOf(look).weapon;
  if (!action) return attackOf(look);
  if (action.kind === "magic" || action.kind === "heal" || action.kind === "support") return "spellcast";
  // A bow or crossbow shoots whatever the blow (its plain Attack too), from where they stand.
  if (weapon === "bow" || weapon === "crossbow") return "shoot";
  if (action.reach === "ranged") return "thrust";
  if (weapon === "staff" || weapon === "spear" || !weapon) return "thrust";
  return "slash";
}

/** Whether `anim` carries the Scion toward the foe. */
export const lunges = (anim: Anim): boolean => anim === "slash" || anim === "thrust";

/** Six tones of a House color, dark to light, to stand in for a cloth palette. */
function ramp(hex: string): string[] {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  const mix = (t: number) => {
    const to = t < 0 ? 0 : 255;
    const k = Math.abs(t);
    return "#" + [r, g, b].map((c) => Math.round(c + (to - c) * k).toString(16).padStart(2, "0")).join("");
  };
  return [mix(-0.8), mix(-0.6), mix(-0.4), mix(-0.15), mix(0), mix(0.25)];
}

type Layer = (typeof LAYERS.layers)[number];
interface Piece {
  layer: Layer;
  /** The six tones to recolor the piece with, or none. */
  tones?: string[];
  /** Recolor every grey (steel) pixel by its brightness instead of by exact palette match: a weapon's metal. */
  byShade?: true;
  /** A glow drawn around the piece (a named or Relic weapon). */
  glow?: string;
  /** The off hand's weapon: drawn in the other hand, behind the body (see drawOff). */
  off?: true;
  /** Only these rows of the sheet are drawn from this piece. */
  rows?: number[];
}

/**
 * A weapon's metal by its quality (Josh 2026-11-10: "increasingly better axes should use the better axe
 * sprites", "you can tint the existing ones different colors too"): Crude iron, Common steel as drawn,
 * Fine silver, Masterwork gold; a Relic or a named weapon is gold and glows.
 */
export const WEAPON_METAL = ["iron", "iron", "", "silver", "gold", "gold"] as const;
export const WEAPON_GLOW = "rgba(255, 200, 110, 0.85)";

/** Every piece of a Scion's sprite, back to front. */

export function piecesOf(look: ScionLook): Piece[] {
  const outfit = outfitOf(look);
  const palettes = LAYERS.palettes as Record<string, { base: string; colors: Record<string, string[]> }>;
  const cloth = palettes.cloth!.colors;
  const [main, second] = [ramp(look.colors[0]), ramp(look.colors[1])];
  const metal = palettes.metal?.colors[pick(METALS[look.job] ?? ["steel"], look.seed, 22)];
  const want: [Slot, string | undefined, string[] | undefined][] = [
    ["body", "body", palettes.body!.colors[look.skin]],
    ["head", `${look.sex === "f" ? "female" : "male"}${look.elderly ? "_elderly" : ""}`, palettes.body!.colors[look.skin]],
    ["hair", look.hair, palettes.hair!.colors[look.hairColor]],
    ["beard", look.beard, palettes.hair!.colors[look.hairColor]],
    ["legs", "pants", cloth.charcoal],
    ["feet", "boots", cloth.leather],
    ["shirt", outfit.shirt, second],
    // Leather and cloth armor is dyed leather brown; mail and plate are worked in their Job's metal.
    ["armor", outfit.armor, LEATHERN.has(outfit.armor ?? "") ? cloth.leather : metal],
    ["tabard", outfit.tabard, main],
    ["belt", outfit.belt, outfit.belt === "leather" || outfit.belt === "double" ? cloth.leather : main],
    ["shoulders", outfit.shoulders, outfit.shoulders === "legion" ? metal : main],
    ["arms", outfit.arms, metal],
    ["wrists", outfit.wrists, outfit.wrists === "bracers" ? metal : second],
    // Knuckles and claws are gauntlets in the weapon's metal.
    ["gloves", outfit.gloves, FISTS.has(look.kit?.weapon ?? "") ? (look.arms && WEAPON_METAL[look.arms.tier] ? palettes.metal?.colors[WEAPON_METAL[look.arms.tier]!] : palettes.metal?.colors.steel) : metal],
    ["neck", outfit.neck, outfit.neck === "cravat" || outfit.neck === "jabot" ? cloth.white : outfit.neck?.startsWith("cape") ? main : metal],
    ["face", outfit.face, undefined],
    ["cape", outfit.cape, main],
    ["capetrim", outfit.capetrim, second],
    ["hat", outfit.hat, HELMS.has(outfit.hat ?? "") ? metal : second],
    ["crest", outfit.crest, outfit.crest?.startsWith("plumage") ? main : metal],
    ["weapon", outfit.weapon, look.arms && WEAPON_METAL[look.arms.tier] ? palettes.metal?.colors[WEAPON_METAL[look.arms.tier]!] : undefined],
    ["shield", outfit.shield, main],
  ];
  const out: Piece[] = [];
  for (const [slot, option, tones] of want) {
    if (!option) continue;
    for (const layer of LAYERS.layers.filter((l) => l.slot === slot && l.option === option && l.sex === look.sex)) {
      // A trim or a feather takes the House's other color.
      const own = "tone" in layer && layer.tone === "accent" ? (tones === second ? main : second) : tones;
      // Steel stays steel unless their Job's metal is another; a cloth piece always takes its colors.
      const keep = layer.material === "metal" ? own !== undefined && own !== palettes.metal?.colors.steel : !!own;
      const glow = slot === "weapon" && look.arms && (look.arms.named || look.arms.tier >= 5) ? { glow: WEAPON_GLOW } : {};
      if (slot === "weapon" && own) out.push({ layer, tones: own, byShade: true, ...glow });
      else if (layer.material && keep && own) out.push({ layer, tones: own });
      else out.push({ layer, ...glow });
      // At rest a greatsword, greataxe, maul, spear or staff has only its behind-the-body layer, so the hand
      // gripping it vanished behind the blade (Josh 2026-12-07: "great sword sprite rendering behind scion"):
      // its rest row is drawn again in front.
      if (slot === "weapon" && layer.z < OFF_Z && REST_IN_FRONT.has(option)) out.push({ ...out[out.length - 1]!, layer: { ...layer, z: REST_FRONT_Z }, rows: [ROW.idle] });
    }
  }
  // A second weapon (dual wield, Josh 2026-12-05): the same layers again, all just behind the body, in order.
  if (look.kit?.off && outfit.weapon)
    for (const layer of LAYERS.layers.filter((l) => l.slot === "weapon" && l.option === look.kit!.off && l.sex === look.sex)) {
      const tones = look.arms && WEAPON_METAL[look.arms.tier] ? palettes.metal?.colors[WEAPON_METAL[look.arms.tier]!] : undefined;
      out.push({ layer: { ...layer, z: OFF_Z + layer.z / 1000 }, off: true, ...(tones ? { tones, byShade: true as const } : {}) });
    }
  return out.sort((a, b) => a.layer.z - b.layer.z);
}

/** Where the off hand's weapon sits: above the weapons' own back layers (8, 9), under the body (10). */
const OFF_Z = 9.2;
/** Where a weapon's rest row is drawn again: with the weapons' own front layers (140, 150). */
const REST_FRONT_Z = 140;
/** The weapons whose rest row exists only behind the body (checked against every weapon layer's pixels). */
const REST_IN_FRONT = new Set(["longsword", "greataxe", "maul", "spear", "staff"]);
/** The off hand's weapon in the side rows: the main hand's resting blade turned around, in the far hand behind the body, in shadow. */
const OFF_SIDE = { x: 4, y: 0, shade: "brightness(0.7)" };

/**
 * Draws an off-hand weapon layer (Josh 2026-12-06: "your dual wielding changes are on the wrong hand"). In the
 * portrait row, which faces us, the main hand's weapon mirrored into the other hand. In the side rows the far
 * hand holds its blade at rest the whole time, turned the other way so it points back behind the body: the
 * main hand's resting frame, mirrored, in every cell.
 */
function drawOff(ctx: CanvasRenderingContext2D, im: CanvasImageSource & { width: number; height: number }): void {
  ctx.save();
  ctx.filter = OFF_SIDE.shade;
  const rows = Math.round(im.height / CELL);
  for (let row = 0; row < rows; row++)
    for (let col = 0; col < COLS; col++) {
      // The portrait mirrors each of its own frames; a side row mirrors the idle row's first frame.
      const [sx, sy] = row === 0 ? [col * CELL, 0] : [0, ROW.idle * CELL];
      ctx.save();
      ctx.translate((col + 1) * CELL + (row === 0 ? 0 : OFF_SIDE.x), row * CELL + (row === 0 ? 0 : OFF_SIDE.y));
      ctx.scale(-1, 1);
      ctx.drawImage(im, sx, sy, CELL, CELL, 0, 0, CELL, CELL);
      ctx.restore();
    }
  ctx.restore();
}

const BASE = `${import.meta.env.BASE_URL ?? "./"}sprites/sovereign-pact/scions/`;
/** Sheets a host has already loaded, by file name (a page that can serve only so many files inlines them). */
const INLINE = (globalThis as { __spScions?: Record<string, string> }).__spScions;
const images = new Map<string, Promise<HTMLImageElement>>();
function image(file: string): Promise<HTMLImageElement> {
  let p = images.get(file);
  if (!p) {
    // A dropped load (a busy browser refuses some) is tried twice more before the layer gives up.
    p = new Promise((resolve, reject) => {
      const load = (tries: number) => {
        const im = new Image();
        im.onload = () => resolve(im);
        im.onerror = () => (tries > 1 ? setTimeout(() => load(tries - 1), 400) : reject(new Error(file)));
        im.src = INLINE?.[file] ?? `${BASE}${file}.webp`;
      };
      load(3);
    });
    // A load that fails (a dropped request) is tried again the next time, not remembered as failed.
    p.catch(() => images.delete(file));
    images.set(file, p);
  }
  return p;
}

const rgb = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255] as const;
};

/** Brightness, 0–255. */
const lum = (r: number, g: number, b: number) => 0.299 * r + 0.587 * g + 0.114 * b;

/**
 * Every grey pixel (steel: little color in it) takes the tone of `tones` nearest its brightness against the
 * steel ramp; wood, leather, gems and the dark outline keep theirs.
 */
function shade(ctx: CanvasRenderingContext2D, w: number, h: number, tones: string[]): void {
  const steel = ((LAYERS.palettes as Record<string, { colors: Record<string, string[]> }>).metal?.colors.steel ?? []).map((x) => lum(...rgb(x)));
  const to = tones.map(rgb);
  const data = ctx.getImageData(0, 0, w, h);
  const d = data.data;
  for (let i = 0; i < d.length; i += 4) {
    if (!d[i + 3]) continue;
    const [r, g, b] = [d[i]!, d[i + 1]!, d[i + 2]!];
    if (Math.max(r, g, b) - Math.min(r, g, b) > 48) continue;
    const l = lum(r, g, b);
    if (l < 40) continue;
    let k = 0;
    for (let j = 1; j < steel.length; j++) if (Math.abs(steel[j]! - l) < Math.abs(steel[k]! - l)) k = j;
    const t = to[k] ?? to.at(-1)!;
    [d[i], d[i + 1], d[i + 2]] = t;
  }
  ctx.putImageData(data, 0, 0);
}

/** A piece drawn on its own canvas, its base palette's colors swapped for `tones`. */
const recolored = new Map<string, Promise<HTMLCanvasElement | HTMLImageElement>>();
function pieceImage(piece: Piece): Promise<HTMLCanvasElement | HTMLImageElement> {
  const { layer, tones } = piece;
  if (!tones) return image(layer.file);
  const key = `${layer.file}|${tones.join()}${piece.byShade ? "|shade" : ""}`;
  let p = recolored.get(key);
  if (!p) {
    p = image(layer.file).then((im) => {
      const c = document.createElement("canvas");
      c.width = im.width;
      c.height = im.height;
      const ctx = c.getContext("2d")!;
      ctx.drawImage(im, 0, 0);
      if (piece.byShade) {
        shade(ctx, c.width, c.height, tones);
        return c;
      }
      const pal = (LAYERS.palettes as Record<string, { base: string; colors: Record<string, string[]> }>)[layer.material!];
      const from = pal?.colors[pal.base];
      if (!from) return c;
      const map = new Map(from.map((h, i) => [rgb(h).join(), rgb(tones[i] ?? tones.at(-1)!)]));
      const data = ctx.getImageData(0, 0, c.width, c.height);
      const d = data.data;
      for (let i = 0; i < d.length; i += 4) {
        if (!d[i + 3]) continue;
        const to = map.get(`${d[i]},${d[i + 1]},${d[i + 2]}`);
        if (to) [d[i], d[i + 1], d[i + 2]] = to;
      }
      ctx.putImageData(data, 0, 0);
      return c;
    });
    recolored.set(key, p);
  }
  return p;
}

/** Canvas is missing under jsdom (the tests); there the sprites are simply not drawn. */
const canDraw = typeof document !== "undefined" && typeof navigator !== "undefined" && !/jsdom/i.test(navigator.userAgent);

/** RGBA pixels, as ImageData holds them. */
export interface Pixels {
  data: Uint8ClampedArray<ArrayBuffer>;
  width: number;
  height: number;
}

/** A layer's pixels, read back from a canvas. */
function pixels(im: HTMLCanvasElement | HTMLImageElement): ImageData {
  const c = document.createElement("canvas");
  c.width = im.width;
  c.height = im.height;
  const ctx = c.getContext("2d")!;
  ctx.drawImage(im, 0, 0);
  return ctx.getImageData(0, 0, c.width, c.height);
}

/**
 * Hair (or a beard) worn under headwear, frame by frame: what lies inside the headwear's outline stays
 * (the hat covers it, and it shows through a hood's opening), as does what falls below it; whatever would
 * poke out above or beside it is cut away.
 */
export function underHat(hair: Pixels, hat: Pixels, cell = CELL): Pixels {
  const out = { data: new Uint8ClampedArray(hair.data), width: hair.width, height: hair.height };
  const w = hair.width;
  const opaque = (d: Pixels, x: number, y: number) => d.data[(y * w + x) * 4 + 3]! > 0;
  for (let cy = 0; cy + cell <= hair.height; cy += cell) {
    for (let cx = 0; cx + cell <= w; cx += cell) {
      // Each row's leftmost and rightmost headwear pixel, and the lowest row it reaches.
      const left: number[] = [];
      const right: number[] = [];
      let top = -1;
      let bottom = -1;
      for (let y = 0; y < cell; y++) {
        for (let x = 0; x < cell; x++) {
          if (!opaque(hat, cx + x, cy + y)) continue;
          left[y] = Math.min(left[y] ?? x, x);
          right[y] = Math.max(right[y] ?? x, x);
          if (top < 0) top = y;
          bottom = y;
        }
      }
      if (top < 0) continue;
      for (let y = 0; y <= bottom; y++) {
        for (let x = 0; x < cell; x++) {
          const inside = y >= top && left[y] !== undefined && x >= left[y]! && x <= right[y]!;
          if (!inside) out.data[((cy + y) * w + cx + x) * 4 + 3] = 0;
        }
      }
    }
  }
  return out;
}

const sheets = new Map<string, Promise<string>>();
/** Sheets are stacked one at a time: each takes several full-size canvases, and a screen of Scions at once ran the browser out of memory. */
let stacking: Promise<unknown> = Promise.resolve();
/** The Scion's whole sheet, stacked from its pieces, as an image URL. */
export function sheetOf(look: ScionLook): Promise<string> {
  const key = JSON.stringify(look);
  let p = sheets.get(key);
  if (!p) {
    const pieces = piecesOf(look);
    p = stacking.then(() => Promise.all(pieces.map(pieceImage))).then((ims) => {
      const c = document.createElement("canvas");
      c.width = CELL * COLS;
      c.height = CELL * LAYERS.rows.length;
      const ctx = c.getContext("2d")!;
      // Every headwear layer together makes the outline the hair is cut to.
      const hats = ims.filter((_, i) => pieces[i]!.layer.slot === "hat");
      let hat: Pixels | null = null;
      if (hats.length) {
        const h = document.createElement("canvas");
        h.width = c.width;
        h.height = c.height;
        const hctx = h.getContext("2d")!;
        for (const im of hats) hctx.drawImage(im, 0, 0);
        hat = hctx.getImageData(0, 0, h.width, h.height);
        h.width = 0;
      }
      for (const [i, im] of ims.entries()) {
        const slot = pieces[i]!.layer.slot;
        if (hat && (slot === "hair" || slot === "beard")) {
          const layer = document.createElement("canvas");
          layer.width = im.width;
          layer.height = im.height;
          const cut = underHat(pixels(im), hat);
          layer.getContext("2d")!.putImageData(new ImageData(cut.data, cut.width, cut.height), 0, 0);
          ctx.drawImage(layer, 0, 0);
          layer.width = 0;
        } else if (pieces[i]!.off) drawOff(ctx, im);
        else if (pieces[i]!.rows) for (const r of pieces[i]!.rows!) ctx.drawImage(im, 0, r * CELL, im.width, CELL, 0, r * CELL, im.width, CELL);
        else if (pieces[i]!.glow) {
          // A named or Relic weapon glows: a soft halo first, the weapon sharp on top.
          ctx.save();
          ctx.shadowColor = pieces[i]!.glow!;
          ctx.shadowBlur = 5;
          ctx.drawImage(im, 0, 0);
          ctx.restore();
          ctx.drawImage(im, 0, 0);
        } else ctx.drawImage(im, 0, 0);
      }
      // A blob URL, not a data URL: every sprite of this Scion names it in its style, and a data URL there
      // is the whole PNG again as text each time (on a busy screen the browser runs out of room for them).
      return new Promise<string>((resolve) =>
        c.toBlob((blob) => {
          resolve(blob ? URL.createObjectURL(blob) : c.toDataURL("image/png"));
          c.width = 0;
        }, "image/png"),
      );
    });
    stacking = p.catch(() => undefined);
    p.catch(() => sheets.delete(key));
    sheets.set(key, p);
  }
  return p;
}

export function useSheet(look: ScionLook | null): string | null {
  const key = look ? JSON.stringify(look) : "";
  const [url, setUrl] = useState<{ key: string; url: string } | null>(null);
  useEffect(() => {
    if (!look || !canDraw) return;
    let live = true;
    sheetOf(look).then(
      (u) => live && setUrl({ key, url: u }),
      () => {},
    );
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return url && url.key === key ? url.url : null;
}

/**
 * One row of a Scion's sheet, `size` CSS pixels per 64 px frame. `crop` shows only part of the frame
 * (x, y, w, h in the frame's own pixels): the head on a chit. A row with several frames plays them in a
 * loop (`loop`) or once, holding the last (`hold`).
 */
export default function ScionSprite(props: { look: ScionLook; anim?: Anim; size?: number | "fit"; crop?: [number, number, number, number]; className?: string; play?: "loop" | "hold"; frame?: number }) {
  if (props.size === "fit") return <Fitted {...props} />;
  return <Frame {...props} size={props.size ?? 64} />;
}

/** A sprite as tall as its box allows (a battle cell). */
function Fitted(props: Parameters<typeof ScionSprite>[0]) {
  const [box, setBox] = useState<HTMLSpanElement | null>(null);
  const [h, setH] = useState(0);
  useEffect(() => {
    if (!box || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(([e]) => setH(Math.floor(e!.contentRect.height)));
    ro.observe(box);
    return () => ro.disconnect();
  }, [box]);
  return (
    <span ref={setBox} className={`sp-scion-fit${props.className ? ` ${props.className}` : ""}`}>
      {h > 0 ? <Frame {...props} className={undefined} size={h * (64 / (props.crop?.[3] ?? 64))} /> : null}
    </span>
  );
}

function Frame({ look, anim = "portrait", size, crop, className, play = "loop", frame }: Omit<Parameters<typeof ScionSprite>[0], "size"> & { size: number }) {
  const url = useSheet(look);
  const [x, y, w, h] = crop ?? [0, 0, 64, 64];
  const k = size / 64;
  const frames = frame === undefined ? FRAMES[anim] : 1;
  const first = START[anim] ?? 0;
  const col = frame ?? first;
  const style: CSSProperties = {
    width: w * k,
    height: h * k,
    // Pixel art stays crisp. Inline, as Vibe Pulse's own pixel sprites are: its stylesheets draw smoothly.
    imageRendering: "pixelated",
    backgroundImage: url ? `url(${url})` : undefined,
    backgroundSize: `${CELL * COLS * k}px ${CELL * LAYERS.rows.length * k}px`,
    backgroundPosition: `${-(col * CELL + 32 + x) * k}px ${-(ROW[anim] * CELL + 32 + y) * k}px`,
    ...(frames > 1
      ? {
          ["--sp-from" as string]: `${-(first * CELL + 32 + x) * k}px`,
          // A loop steps past the last frame and wraps; a held swing stops on its last frame. The chant
          // sways: it plays to its last frame and back.
          ["--sp-to" as string]: `${-((first + (play === "loop" && anim !== "chant" ? frames : frames - 1)) * CELL + 32 + x) * k}px`,
          ["--sp-y" as string]: `${-(ROW[anim] * CELL + 32 + y) * k}px`,
          animation: `sp-scion ${frames * (FRAME_MS[anim] ?? 110)}ms ${
            anim === "chant" ? `steps(${frames}, jump-none) infinite alternate` : play === "loop" ? `steps(${frames}) infinite` : `steps(${frames}, jump-none) 1 forwards`
          }`,
        }
      : {}),
  };
  return <span className={`sp-scion${className ? ` ${className}` : ""}`} style={style} aria-hidden="true" />;
}
