// A Scion's battle numbers in town (Josh 2026-12-02): what a battle would build, shown to their own House.
import { describe, expect, it } from "vitest";
import { partyOf } from "./journey.ts";
import { sheetOf } from "./sheet.ts";
import { calm, campaign } from "./testing.ts";
import { view } from "./view.ts";

describe("the Scion's sheet", () => {
  it("matches the Scion a battle builds", () => {
    const s = calm(campaign(2, 3));
    const p = s.people.find((x) => x.host === 0 && x.status === "scion")!;
    const sheet = sheetOf(s, p);
    const [u] = partyOf(s, [p.id]);
    expect(sheet.hp).toBe(u!.maxHp);
    expect(sheet.sanity).toBe(u!.maxSanity);
    expect(sheet.dur).toEqual(u!.maxDur);
    expect(sheet.evasion).toBe(u!.evasion);
    expect(sheet.attack).toBeGreaterThan(0);
    expect(sheet.attackCrit).toBeGreaterThan(sheet.attack);
    expect(sheet.crit).toBeGreaterThanOrEqual(5);
  });

  it("shows only to the House that readies them", () => {
    const s = calm(campaign(2, 3));
    const p = s.people.find((x) => x.host === 0 && x.status === "scion")!;
    expect(view(s, s.players[0]!).people.find((x) => x.id === p.id)?.sheet).toBeDefined();
    expect(view(s, s.players[1]!).people.find((x) => x.id === p.id)?.sheet).toBeUndefined();
  });
});
