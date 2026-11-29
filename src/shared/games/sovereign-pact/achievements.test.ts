import { describe, expect, it } from "vitest";
import { sovereignPactAchievements as LIST } from "./achievements.ts";
import sovereignPact from "./index.ts";
import type { SovState } from "./state.ts";
import { campaign } from "./testing.ts";

const earned = (state: SovState, seat = 0) => new Set(LIST.filter((a) => a.earned({ state, seat, won: !!state.outcome?.won, players: [] })).map((a) => a.key));

describe("achievements", () => {
  it("are 6 to 12 with unique kebab-case keys, every rarity among them, on the definition", () => {
    expect(LIST.length).toBeGreaterThanOrEqual(6);
    expect(LIST.length).toBeLessThanOrEqual(12);
    expect(new Set(LIST.map((a) => a.key)).size).toBe(LIST.length);
    for (const a of LIST) expect(a.key).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    expect(new Set(LIST.map((a) => a.rarity))).toEqual(new Set(["easy", "skill", "rare"]));
    expect(sovereignPact.achievements).toBe(LIST);
  });

  it("give nothing for a campaign just begun", () => {
    expect(earned(campaign(2))).toEqual(new Set());
  });

  it("read the end: enduring, the throne, Doom, the full length and an empty Chronicle", () => {
    const s = campaign(2);
    s.outcome = { won: true, reason: "The kingdom endured 20 Years." };
    s.doom = 30;
    const got = earned(s);
    for (const key of ["kingdom-endures", "rift-held", "twenty-years", "empty-chronicle"]) expect(got).toContain(key);
    s.houses[0]!.chronicle.push({ name: "Bob", year: 3, cause: "boss", level: 4 });
    expect(earned(s)).not.toContain("empty-chronicle");
    expect([earned(s, 0).has("took-the-throne"), earned(s, 1).has("took-the-throne")]).toContain(true);
    s.outcome = { won: false, reason: "The city was overwhelmed in Year 9." };
    expect(earned(s)).toEqual(new Set());
  });

  it("read a House's own Scions and buildings, and the shared bestiary", () => {
    const s = campaign(2);
    const own = s.people.find((p) => p.house === 0 && p.status === "scion")!;
    own.level = 20;
    own.hist.led = 3;
    own.mastered = ["soldier", "knight", "magus"];
    s.houses[0]!.buildings.forge = 3;
    for (let i = 0; i < 40; i++) s.bestiary.kills[`foe${i}`] = 1;
    expect(earned(s)).toEqual(new Set(["built-to-last", "led-the-march", "old-blood", "three-masteries", "know-thy-enemy"]));
    expect(earned(s, 1)).toEqual(new Set(["know-thy-enemy"]));
  });
});
