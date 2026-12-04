import { describe, expect, it } from "vitest";
import { moveAbout, moveTip } from "./moves";
import { tpGains } from "./BattleScreen";

describe("what a move is (Josh 2026-12-02: \"Pile On: blah blah\")", () => {
  it("reads a creature's move off its data", () => {
    expect(moveTip("pile_on")).toBe("Pile On: 90% damage to the front of every row; winds up first.");
  });

  it("uses a Job's own text", () => {
    expect(moveAbout("challenger").name).toBe("Challenger");
    expect(moveAbout("challenger").text).toMatch(/Provoke/);
  });
});

describe("TP in the log (Josh 2026-12-02)", () => {
  it("says who gained TP in a turn", () => {
    const v = (id: number, tp: number) => [id, 10, 0, tp, 50, 0, 0, 0, [], []] as never;
    const before = new Map([[1, v(1, 10)], [2, v(2, 0)]]);
    const after = new Map([[1, v(1, 22)], [2, v(2, 0)]]);
    expect(tpGains(before, after, (id) => (id === 1 ? "Aldric Vane" : "Mara"), () => true)).toBe("TP: Aldric +12");
    expect(tpGains(before, before, () => "x")).toBe("");
  });
});
