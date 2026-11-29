// Achievements, checked on the last state of a finished campaign (Vibe Pulse stores unlocks by their keys,
// so keys never change once shipped). A seat's House is houses[seat]; its own Scions are the people born
// to it, wherever they serve as Wards. No daily tasks: a campaign runs for hours, and a game in preview
// is kept out of the daily challenge anyway (DECISIONS 2026-11-29).
import type { GameAchievement } from "../../achievements.ts";
import { placements } from "./score.ts";
import type { SovState } from "./state.ts";

const endured = (s: SovState) => s.outcome?.won === true;
const ownPeople = (s: SovState, seat: number) => s.people.filter((p) => p.house === seat && p.status !== "recruit");

export const sovereignPactAchievements: readonly GameAchievement<SovState>[] = [
  { key: "kingdom-endures", name: "The kingdom endures", description: "Hold the kingdom to the last Year of a campaign.", rarity: "easy", earned: ({ state }) => endured(state) },
  {
    key: "built-to-last",
    name: "Built to last",
    description: "Raise one of your House's buildings to level 3.",
    rarity: "easy",
    earned: ({ state, seat }) => Object.values(state.houses[seat]?.buildings ?? {}).some((level) => (level ?? 0) >= 3),
  },
  {
    key: "led-the-march",
    name: "At the head of the march",
    description: "Have one Scion of your House lead three expeditions.",
    rarity: "easy",
    earned: ({ state, seat }) => ownPeople(state, seat).some((p) => (p.hist.led ?? 0) >= 3),
  },
  {
    key: "took-the-throne",
    name: "Sovereign",
    description: "Take the throne over at least one other House when the kingdom endures.",
    rarity: "skill",
    earned: ({ state, seat }) => endured(state) && state.houses.length >= 2 && placements(state)[seat] === 1,
  },
  {
    key: "old-blood",
    name: "Old blood",
    description: "Raise a Scion of your House to level 20.",
    rarity: "skill",
    earned: ({ state, seat }) => ownPeople(state, seat).some((p) => p.level >= 20),
  },
  {
    key: "three-masteries",
    name: "Three masteries",
    description: "Have one Scion of your House master three Jobs.",
    rarity: "skill",
    earned: ({ state, seat }) => ownPeople(state, seat).some((p) => p.mastered.length >= 3),
  },
  {
    key: "rift-held",
    name: "The rift held",
    description: "Hold the kingdom to the last Year with Doom below 50.",
    rarity: "skill",
    earned: ({ state }) => endured(state) && state.doom < 50,
  },
  {
    key: "know-thy-enemy",
    name: "Know thy enemy",
    description: "Fill the bestiary with 40 kinds of foe in one campaign.",
    rarity: "skill",
    earned: ({ state }) => Object.keys(state.bestiary.kills).length >= 40,
  },
  {
    key: "twenty-years",
    name: "Twenty Years",
    description: "Hold the kingdom through a full campaign of 20 Years.",
    rarity: "rare",
    earned: ({ state }) => endured(state) && state.opts.length === "full",
  },
  {
    key: "empty-chronicle",
    name: "An empty Chronicle",
    description: "Hold the kingdom to the last Year without one of your House's Scions dying.",
    rarity: "rare",
    earned: ({ state, seat }) => endured(state) && (state.houses[seat]?.chronicle.length ?? 1) === 0,
  },
];
