// The tags on an expedition event's choice (Josh 2026-12-04: "maybe include [tags] on events, since certain
// traits etc. interact with them, would be cool to know which ones are being influenced"): what each part of
// the choice's rule looks for, in the order it looks (`a|b` tries b when nobody fits a).
import { Content } from "@vibepulse/shared/games/sovereign-pact";

const words = (x: string) => x.replace(/_/g, " ").replace(/^\w/, (c) => c.toUpperCase());
const title = (x: string) => x.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

/** A tag for one alternative of a rule, or null for one that singles out nobody in particular (the vote, the Leader, chance). */
export function ruleTag(alt: string): string | null {
  const [side, kind = "", id = ""] = alt.split(":");
  if (side === "house") {
    if (kind === "trait") return Content.HOUSE_TRAIT_BY_ID.get(id)?.name ?? title(id);
    if (kind === "highest_standing") return "Highest Standing";
    if (kind === "lowest_standing") return "Lowest Standing";
    return null;
  }
  if (side !== "scion" || kind === "random") return null;
  if (kind === "trait") return Content.TRAIT_BY_ID.get(id)?.name ?? title(id);
  if (kind === "job") return Content.JOB_BY_ID.get(id as never)?.name ?? title(id);
  if (kind === "tarot") return Content.TAROT_BY_ID.get(id)?.name ?? title(id);
  if (kind === "highest") return title(id);
  if (kind === "lowest") return `Lowest ${title(id)}`;
  if (kind === "wields" || kind === "wears") return Content.ITEM_BASE_BY_ID.get(id)?.name ?? title(id);
  if (kind === "cursed") return "Cursed gear";
  if (kind === "changed") return "Changed";
  if (kind === "change") return Content.CHANGE_BY_ID.get(id)?.name ?? title(id);
  if (kind === "injured") return "Injured";
  if (kind === "retired_once") return "Once retired";
  if (kind === "heaviest_gear") return "Heaviest gear";
  if (kind === "most_open_slots") return "Fewest worn";
  return words(kind);
}

/** The tags of a whole rule, each with whether it is the one that takes hold now (`held`, from the view). */
export function ruleTags(rule: string, held: number | null | undefined): { tag: string; on: boolean }[] {
  return rule.split("|").flatMap((alt, i) => {
    const tag = ruleTag(alt);
    return tag ? [{ tag, on: held === i }] : [];
  });
}
