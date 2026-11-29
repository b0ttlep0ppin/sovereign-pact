// Daily challenge task shape, matching Vibe Pulse's (its shared/src/daily.ts).
import type { SeatOutcome } from "./achievements.ts";
import type { TableOptions } from "./table-options.ts";

export interface DailyTask<State> {
  /** Unique within the game, kebab-case. */
  key: string;
  /** Short, for headings. */
  title: string;
  /** What to do. */
  description: string;
  /** Seats in the match, the player's included; bots take the rest. */
  seats: number;
  /** Table options this task plays under, over the game's standard ones. */
  options?: TableOptions;
  done(outcome: SeatOutcome<State>): boolean;
}

/** Names a challenge: the daily one from the free games, or the premium one. */
export type ChallengeId = { kind: "daily" | "premium"; day: string };
