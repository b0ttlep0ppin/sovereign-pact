// What a move is, for hovering a warned attack, a charge on the turn order or a line of the log (Josh
// 2026-12-02: "mouse hover log and square should say what move is coming, for example Pile On: blah").
// A Job's abilities carry their own text; a creature's are data only, so their text is read off it.
import { Content } from "@vibepulse/shared/games/sovereign-pact";

const words = (id: string) => id.replace(/^item:/, "").replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

type CreatureMove = (typeof Content.ENEMIES)[number]["abilities"][number];

/** Every creature's moves by id (the first one met; moves of one id are alike). */
const CREATURE: ReadonlyMap<string, CreatureMove> = (() => {
  const out = new Map<string, CreatureMove>();
  for (const e of [...Content.ENEMIES, ...Content.BOSSES]) for (const a of e.abilities) if (!out.has(a.id)) out.set(a.id, a);
  return out;
})();

const COLUMN: Record<string, string> = { F: "the front rank", M: "the middle rank", B: "the back rank" };

/** Where a shape lands, in play terms. */
export function shapeWords(shape: string): string {
  const [name, arg] = shape.split(":");
  switch (name) {
    case "single":
      return "one target";
    case "lob":
      return "one target, lobbed over the front";
    case "row":
      return "a whole row";
    case "band":
      return `${arg} rows`;
    case "all":
      return "everyone on that side";
    case "column":
      return COLUMN[arg ?? ""] ?? "a whole rank";
    case "burst":
      return `a ${(arg ?? "3x3").replace("x", "×")} burst`;
    case "adjacent":
      return "everyone beside it";
    case "line":
      return `${arg} in a line along the row`;
    case "front_each_row":
      return "the front of every row";
    case "checker":
      return "every other cell";
    case "random":
      return `${arg} at random`;
    case "self":
      return "itself";
    default:
      return words(name ?? shape);
  }
}

const statusName = (id: string) => words(id);

/** A creature's move told from its data: where it lands, how hard, and what it leaves behind. */
function creatureText(a: CreatureMove): string {
  const parts: string[] = [];
  const x = a as CreatureMove & { hits?: number; sanity?: number; drain?: number; charge?: number; element?: string; statuses?: { id: string; chance: number }[] };
  if (a.power > 0) parts.push(`${Math.round(a.power * 100)}% damage${x.element ? ` as ${words(x.element)}` : ""} to ${shapeWords(a.shape)}${x.hits && x.hits > 1 ? `, ${x.hits} blows` : ""}`);
  else if (a.shape !== "self") parts.push(`On ${shapeWords(a.shape)}`);
  if (x.sanity) parts.push("strikes at Sanity");
  if (x.drain) parts.push("drinks the life it takes");
  for (const s of x.statuses ?? []) parts.push(`${s.chance >= 100 ? "gives" : `${s.chance}% to inflict`} ${statusName(s.id)}`);
  if (x.charge) parts.push("winds up first");
  const text = parts.join("; ");
  return text ? `${text[0]!.toUpperCase()}${text.slice(1)}.` : "";
}

/** A move's name and what it does. */
export function moveAbout(id: string): { name: string; text: string } {
  const job = Content.ACTIVE_BY_ID.get(id);
  if (job) return { name: job.name, text: job.text };
  const item = Content.CONSUMABLE_BY_ID.get(id.replace(/^item:/, ""));
  if (item) return { name: item.name, text: (item as { text?: string }).text ?? "" };
  const creature = CREATURE.get(id);
  return { name: words(id), text: creature ? creatureText(creature) : "" };
}

/** "Pile On: 90% damage to the front of every row; winds up first." */
export const moveTip = (id: string): string => {
  const m = moveAbout(id);
  return m.text ? `${m.name}: ${m.text}` : m.name;
};
