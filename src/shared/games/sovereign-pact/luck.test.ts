// Josh 2026-12-02: "Dice rolls for town and expedition events, so you know whether an outcome is good or not".
import { describe, expect, it } from "vitest";
import { TOWN_EVENTS } from "./content.ts";
import { luckLine, townWorth } from "./luck.ts";
import { outcome } from "./omens.ts";
import { calm, campaign } from "./testing.ts";

const table = [
  { w: 60, worth: 2 },
  { w: 30, worth: 0 },
  { w: 10, worth: -3 },
];
const worth = (o: (typeof table)[number]) => o.worth;

describe("the dice on an outcome", () => {
  it("says where the roll fell, higher always better, and how much of the table was better or worse", () => {
    expect(luckLine(table, table[0]!, 12, worth)).toBe("The dice: 53 of 100. The best that could fall; 40% would have gone worse.");
    expect(luckLine(table, table[1]!, 70, worth)).toBe("The dice: 21 of 100. 60% would have gone better, 10% worse.");
    expect(luckLine(table, table[2]!, 95, worth)).toBe("The dice: 6 of 100. The worst that could fall; 90% would have gone better.");
    expect(luckLine([table[0]!], table[0]!, 0, worth)).toBeNull();
    expect(luckLine(table, table[0]!, undefined, worth)).toMatch(/^Fortune chose it\./);
  });

  it("counts a town outcome's boons up and its banes down", () => {
    expect(townWorth([{ resources: { gold: 10 } }])).toBeGreaterThan(0);
    expect(townWorth([{ raze: "best" }, { accord: -5 }])).toBeLessThan(0);
    expect(townWorth([{ to: "target", raze: "best" }])).toBe(0);
  });

  it("goes on the Omens' card with the outcome", () => {
    const s = calm(campaign(2, 3));
    const ev = TOWN_EVENTS.find((e) => e.options?.some((o) => o.outcomes.length > 1 && !o.champion && !o.target && !o.accuse && !o.bid))!;
    const opt = ev.options!.find((o) => o.outcomes.length > 1 && !o.champion && !o.target && !o.accuse && !o.bid)!;
    outcome(s, ev, opt, 0);
    expect(s.omensTold!.at(-1)!.lines[0]!.text).toMatch(/^The dice: \d+ of 100\./);
  });
});
