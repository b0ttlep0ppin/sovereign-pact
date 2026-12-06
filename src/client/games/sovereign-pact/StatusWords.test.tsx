import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import StatusWords from "./StatusWords";
import { statusAbout, statusName } from "./statusLook";
import { tpGains } from "./BattleScreen";
import type { Vitals } from "@vibepulse/shared/games/sovereign-pact";
import { ruleTags } from "./eventTags";
import { affinityText } from "./Stats";
import { TUNING } from "@vibepulse/shared/games/sovereign-pact";

describe("statuses marked in ability text (Josh 2026-12-02)", () => {
  it("sets off each status with a hover saying what it does", () => {
    const { container } = render(<StatusWords text="Needs a shield: the column gains Guard Up for 300 ticks, and foes may Stun." />);
    const marked = [...container.querySelectorAll(".sp-status-word")].map((x) => x.textContent);
    expect(marked).toEqual(["Guard Up", "Stun"]);
    expect(container.querySelector(".sp-status-word")!.getAttribute("title")).toMatch(/^Guard Up: /);
    expect(container.textContent).toBe("Needs a shield: the column gains Guard Up for 300 ticks, and foes may Stun.");
  });
});

describe("a song carried as a status (Josh 2026-12-04: \"Hymn of Iron: Tooltip is weird\")", () => {
  it("goes by its own name and says what it does", () => {
    expect(statusName("hymn_of_iron")).toBe("Hymn of Iron");
    expect(statusAbout("hymn_of_iron")).toBe("Melody song: Allies take 15% less physical damage.");
    expect(statusName("guard_up@120")).toBe("Guard Up");
  });
});

describe("affinity's tooltip (Josh 2026-12-04)", () => {
  it("says a positive affinity adds damage in its element as well as taking less", () => {
    const edge = Math.round(50 * TUNING.combat.affinityOffense);
    expect(affinityText("Fire", 50)).toBe(`+50: takes 50% less Fire damage, deals ${edge}% more`);
    expect(affinityText("Water", -20)).toBe("-20: takes 20% more Water damage");
    expect(affinityText("Wind", 0)).toBe("0: takes it as it comes");
  });
});

describe("an event choice's tags (Josh 2026-12-04)", () => {
  it("names what each part of the rule looks for, lighting the one that holds", () => {
    expect(ruleTags("scion:trait:brave|scion:highest:might", 1)).toEqual([
      { tag: "Brave", on: false },
      { tag: "Might", on: true },
    ]);
    expect(ruleTags("vote", 0)).toEqual([]);
    expect(ruleTags("scion:lowest:sanity|scion:random", 1)).toEqual([{ tag: "Lowest Sanity", on: false }]);
  });
});

describe("TP lines in the log (Josh 2026-12-04)", () => {
  it("gives a creature its whole name and a Scion their first", () => {
    const v = (id: number, tp: number) => [id, 10, 0, tp, 0, 0, 0, 0, [], []] as unknown as Vitals;
    const before = new Map([[1, v(1, 0)], [2, v(2, 0)]]);
    const after = new Map([[1, v(1, 12)], [2, v(2, 5)]]);
    const names: Record<number, string> = { 1: "Aldric Vane", 2: "The Ancient Tree King" };
    expect(tpGains(before, after, (id) => names[id]!, (id) => id === 1)).toBe("TP: Aldric +12, The Ancient Tree King +5");
  });
});
