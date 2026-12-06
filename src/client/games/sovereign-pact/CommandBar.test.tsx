import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { sovereignPact as g, type ComboView, type TurnView, Testing } from "@vibepulse/shared/games/sovereign-pact";
import BattleScreen from "./BattleScreen";
import { finisherNeeds } from "./CommandBar";
const { campaign, found, recorded, warbandBattle } = Testing;


/** A battle on screen at its last turn, waiting on one of the party: a hand-made turn to command. */
const setup = (turn: (scion: number, foe: { side: "enemy"; col: number; row: number }) => TurnView | null, waiting: string | null = null) => {
  const s = found(campaign(1, 2));
  const view = g.view(s, s.players[0]!);
  const { replay } = recorded(warbandBattle(3, 3), "An Encounter");
  const live = { ...replay, frames: replay.frames.slice(0, 2) };
  const scion = live.units.find((u) => u.side === "party")!.id;
  const foe = live.start.find((v) => live.units.find((u) => u.id === v[0])?.side === "enemy")!;
  const send = vi.fn();
  render(<BattleScreen replay={live} view={view} onClose={() => {}} live={{ turn: turn(scion, { side: "enemy", col: foe[5], row: foe[6] }), waiting, send }} />);
  fireEvent.keyDown(screen.getByRole("dialog"), { key: "End" });
  return { send, foe: { side: "enemy" as const, col: foe[5], row: foe[6] } };
};

const turnOf = (unit: number, foe: { side: "enemy"; col: number; row: number }): TurnView => ({
  unit,
  moved: false,
  acted: false,
  moves: [[1, 0]],
  abilities: [
    { id: "attack", name: "Attack", mp: 0, tp: 0, why: null, aim: "unit", targets: [foe] },
    { id: "rally", name: "Rally", mp: 6, tp: 0, why: null, aim: "self" },
    { id: "firestorm", name: "Firestorm", mp: 40, tp: 0, why: "not enough MP", aim: "area", side: "enemy", shape: "burst:3x3" },
  ],
  items: [],
});

describe("commanding a turn (§15.5)", () => {
  it("lists what the Scion can do, with costs, and greys out what they cannot", () => {
    setup(turnOf);
    expect(screen.getByRole("group", { name: /'s turn$/ })).toBeTruthy();
    // Each Job's abilities sit under its command set: Warfare (Soldier), Sorcery (Magus).
    fireEvent.click(screen.getByRole("button", { name: "Warfare ▸" }));
    expect(screen.getByRole("button", { name: /^Rally/ }).textContent).toBe("Rally 6 MP");
    fireEvent.click(screen.getByRole("button", { name: "◂ Back" }));
    expect((screen.getByRole("button", { name: "Sorcery ▸" }) as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "Sorcery ▸" }));
    expect(screen.queryByRole("button", { name: /^Firestorm/ })).toBe(null);
  });

  it("hovering a choice shows the turn order it would leave (Josh 2026-12-04)", () => {
    setup((unit, foe) => {
      const t = turnOf(unit, foe);
      return { ...t, abilities: t.abilities.map((a) => (a.id === "attack" ? { ...a, order: [{ unit }, { unit: 999 }, { unit }] } : a)) };
    });
    const attack = screen.getByRole("button", { name: /^Attack/ });
    fireEvent.mouseEnter(attack);
    const order = screen.getByRole("list", { name: "Turn order if they do this" });
    expect(order.querySelectorAll(".is-ahead").length).toBe(1);
    fireEvent.mouseLeave(attack);
    expect(screen.queryByRole("list", { name: "Turn order if they do this" })).toBe(null);
  });

  it("hands the rest of the battle to the gambits turn by turn, and command can be taken back (Josh 2026-12-04)", () => {
    vi.useFakeTimers();
    try {
      const { send } = setup(turnOf);
      fireEvent.click(screen.getByRole("button", { name: "Gambits: the rest of the battle" }));
      expect(screen.getByText(/The gambits command your Scions/)).toBeTruthy();
      act(() => void vi.advanceTimersByTime(1000));
      expect(send).toHaveBeenCalledWith({ auto: "turn" });
      expect(send).not.toHaveBeenCalledWith({ auto: "battle" });
      fireEvent.click(screen.getByRole("button", { name: "Take command" }));
      expect(screen.getByRole("group", { name: /'s turn$/ })).toBeTruthy();
    } finally {
      vi.useRealTimers();
    }
  });

  it("hands command back when a foe winds up a telegraphed blow (Josh 2026-12-04)", () => {
    const s = found(campaign(1, 2));
    const view = g.view(s, s.players[0]!);
    const { replay } = recorded(warbandBattle(3, 3), "An Encounter");
    const live = { ...replay, frames: replay.frames.slice(0, 2) };
    const scion = live.units.find((u) => u.side === "party")!.id;
    const foe = live.units.find((u) => u.side === "enemy")!;
    const at = live.start.find((v) => v[0] === foe.id)!;
    const cell = { side: "enemy" as const, col: at[5], row: at[6] };
    const send = vi.fn();
    const seat = (r: typeof live) => <BattleScreen replay={r} view={view} onClose={() => {}} live={{ turn: turnOf(scion, cell), waiting: null, send }} />;
    const { rerender } = render(seat(live));
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "End" });
    fireEvent.click(screen.getByRole("button", { name: "Gambits: the rest of the battle" }));
    expect(screen.getByText(/The gambits command your Scions/)).toBeTruthy();
    const warned = { ...live, frames: [...live.frames, { ev: [{ t: "charge" as const, unit: foe.id, ability: "slam", target: { side: "party" as const, col: 0, row: 0 }, ticks: 100, telegraph: true }], vit: live.frames.at(-1)!.vit }] };
    rerender(seat(warned));
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "End" });
    expect(screen.getByText(/the gambits hand command back/)).toBeTruthy();
    expect(screen.queryByText(/The gambits command your Scions/)).toBe(null);
  });

  it("after the action, offers only a move or the turn's end (§10.4, Josh 2026-12-02)", () => {
    const { send } = setup((unit, foe) => ({ ...turnOf(unit, foe), acted: true, abilities: [], items: [] }));
    expect(screen.getByText(/has acted: move now, or end the turn/)).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Defend" })).toBe(null);
    fireEvent.click(screen.getByRole("button", { name: "Move" }));
    expect(screen.getByRole("group", { name: "Choose a target" })).toBeTruthy();
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
    fireEvent.click(screen.getByRole("button", { name: "End the turn" }));
    expect(send).toHaveBeenCalledWith({ end: true });
  });

  it("only plays a fight being fought forward: no stepping back off the waiting turn (Josh's playtest)", () => {
    setup(turnOf);
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "ArrowLeft" });
    fireEvent.keyDown(screen.getByRole("dialog"), { key: " " });
    expect(screen.getByRole("group", { name: /'s turn$/ })).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Previous turn" })).toBe(null);
    expect(screen.queryByRole("slider", { name: "Turn" })).toBe(null);
  });

  it("aims at a target by keyboard: arrows, then Enter", () => {
    const { send, foe } = setup(turnOf);
    fireEvent.click(screen.getByRole("button", { name: "Attack" }));
    expect(screen.getByRole("group", { name: "Choose a target" })).toBeTruthy();
    expect(document.querySelectorAll(".sp-unit.is-targetable, .sp-cell.is-target").length).toBeGreaterThan(0);
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "ArrowDown" });
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "Enter" });
    expect(send).toHaveBeenCalledWith({ action: { do: "ability", ability: "attack", target: foe } });
  });

  it("shows the chance to hit the foe being aimed at (Josh 2026-11-03)", () => {
    setup((unit, foe) => ({ ...turnOf(unit, foe), abilities: [{ id: "attack", name: "Attack", mp: 0, tp: 0, why: null, aim: "unit", targets: [foe], hit: [72] }] }));
    fireEvent.click(screen.getByRole("button", { name: "Attack" }));
    expect(screen.getByRole("group", { name: "Choose a target" }).textContent).toContain("72% to hit.");
    expect(document.querySelector(".sp-unit__hit")?.textContent).toBe("72%");
  });

  it("aims by clicking the cell, and backs out with Escape", () => {
    const { send } = setup(turnOf);
    fireEvent.click(screen.getByRole("button", { name: "Move" }));
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
    expect(screen.queryByRole("group", { name: "Choose a target" })).toBe(null);
    fireEvent.click(screen.getByRole("button", { name: "Move" }));
    fireEvent.click(document.querySelector(".sp-grid--party .sp-cell.is-target")!);
    expect(send).toHaveBeenCalledWith({ move: [1, 0] });
  });

  it("sends a self-aimed choice at once", () => {
    const { send } = setup(turnOf);
    fireEvent.click(screen.getByRole("button", { name: "Warfare ▸" }));
    fireEvent.click(screen.getByRole("button", { name: /^Rally/ }));
    expect(send.mock.calls[0]![0]).toMatchObject({ action: { do: "ability", ability: "rally", target: { side: "party" } } });
  });

  it("holds the bar back once a command is sent, until the turn moves on or the command is refused (Josh 2026-12-06)", () => {
    vi.useFakeTimers();
    try {
      const s = found(campaign(1, 2));
      const view = g.view(s, s.players[0]!);
      const { replay } = recorded(warbandBattle(3, 3), "An Encounter");
      const live = { ...replay, frames: replay.frames.slice(0, 2) };
      const scion = live.units.find((u) => u.side === "party")!.id;
      const at = live.start.find((v) => live.units.find((u) => u.id === v[0])?.side === "enemy")!;
      const foe = { side: "enemy" as const, col: at[5], row: at[6] };
      const send = vi.fn();
      const seat = (error: { message: string } | null, turn = turnOf(scion, foe)) => (
        <BattleScreen replay={live} view={view} onClose={() => {}} live={{ turn, waiting: null, send, error }} />
      );
      const { rerender } = render(seat(null));
      fireEvent.keyDown(screen.getByRole("dialog"), { key: "End" });
      fireEvent.click(screen.getByRole("button", { name: "Attack" }));
      fireEvent.keyDown(screen.getByRole("dialog"), { key: "Enter" });
      expect(send).toHaveBeenCalledTimes(1);
      // The answer has not come: the same turn is not offered again, so a second click can't go astray.
      expect(screen.queryByRole("group", { name: /'s turn$/ })).toBe(null);
      expect(screen.getByText("The command is given…")).toBeTruthy();
      // A refusal hands the turn back and says why.
      rerender(seat({ message: "That foe is out of reach." }));
      expect(screen.getByRole("alert").textContent).toBe("That foe is out of reach.");
      expect(screen.getByRole("group", { name: /'s turn$/ })).toBeTruthy();
      // The turn moving on (here: the Scion has acted) offers the bar at once.
      fireEvent.click(screen.getByRole("button", { name: "Attack" }));
      fireEvent.keyDown(screen.getByRole("dialog"), { key: "Enter" });
      expect(screen.queryByRole("group", { name: /'s turn$/ })).toBe(null);
      rerender(seat(null, { ...turnOf(scion, foe), acted: true, abilities: [], items: [] }));
      expect(screen.getByText(/has acted: move now, or end the turn/)).toBeTruthy();
      // No answer at all: the bar comes back after a few seconds.
      fireEvent.click(screen.getByRole("button", { name: "End the turn" }));
      expect(screen.getByText("The command is given…")).toBeTruthy();
      act(() => void vi.advanceTimersByTime(4000));
      expect(screen.getByText(/has acted: move now, or end the turn/)).toBeTruthy();
    } finally {
      vi.useRealTimers();
    }
  });

  it("hands the next turns to the gambits from the bar", () => {
    setup(turnOf);
    fireEvent.click(screen.getByRole("button", { name: "Gambits: the rest of the battle" }));
    expect(screen.getByText(/The gambits command your Scions/)).toBeTruthy();
  });

  it("says whom the battle waits on when it is not this seat", () => {
    setup(() => null, "House Varn");
    expect(screen.getByText("Waiting on House Varn.")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Hide the battle" })).toBeTruthy();
  });

  it("builds a Pugilist's combo: moves chained with their TP, a finisher once its pattern is met, then the strike", () => {
    const combo = (unit: number, foe: { side: "enemy"; col: number; row: number }): TurnView => ({
      ...turnOf(unit, foe),
      combo: {
        tp: 60,
        mp: 0,
        repeatTp: 5,
        targets: [foe],
        moves: [
          { id: "jab", name: "Jab", tp: 5, mp: 0, tag: "jab", strike: true, why: null },
          { id: "low_kick", name: "Low Kick", tp: 10, mp: 0, tag: "kick", strike: true, why: null },
          { id: "flurry", name: "Flurry", tp: 20, mp: 0, tag: "finisher", finisher: "jab,jab,jab", strike: true, why: null },
        ],
      },
    });
    const { send, foe } = setup(combo);
    fireEvent.click(screen.getByRole("button", { name: /^Build a combo/ }));
    const flurry = () => screen.getByRole("button", { name: /^Flurry/ }) as HTMLButtonElement;
    const jab = () => screen.getByRole("button", { name: /^Jab/ });
    expect(flurry().disabled).toBe(true);
    // What each finisher still needs, and what the chain earns (Josh 2026-12-06).
    expect(screen.getByText("Needs jab, then jab, then jab")).toBeTruthy();
    expect(screen.getByText(/Striking now lands these moves with no finisher/)).toBeTruthy();
    fireEvent.click(jab());
    // A repeat costs 5 TP more each time.
    expect(jab().textContent).toMatch(/10 TP/);
    expect(screen.getByText("Needs jab, then jab")).toBeTruthy();
    fireEvent.click(jab());
    fireEvent.click(jab());
    expect(flurry().disabled).toBe(false);
    expect(screen.getByText("Ready: add it to finish")).toBeTruthy();
    expect(screen.getByText(/This chain earns Flurry/)).toBeTruthy();
    fireEvent.click(flurry());
    expect((screen.getByRole("button", { name: /^Low Kick/ }) as HTMLButtonElement).disabled).toBe(true);
    expect(screen.getByRole("list", { name: "The chain" }).textContent).toBe("JabJabJabFlurry");
    fireEvent.click(screen.getByRole("button", { name: /^Strike/ }));
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "Enter" });
    expect(send).toHaveBeenCalledWith({ action: { do: "combo", moves: ["jab", "jab", "jab", "flurry"], target: foe } });
  });
});

describe("a finisher's progress (Josh 2026-12-06)", () => {
  const combo: ComboView = {
    tp: 99,
    mp: 0,
    repeatTp: 5,
    targets: [],
    moves: [
      { id: "jab", name: "Jab", tp: 5, mp: 0, tag: "jab", strike: true, why: null },
      { id: "low_kick", name: "Low Kick", tp: 10, mp: 0, tag: "kick", strike: true, why: null },
      { id: "high_kick", name: "High Kick", tp: 10, mp: 0, tag: "kick", strike: true, why: null },
    ],
  };
  it("counts the run at the chain's end that starts the pattern, and different moves", () => {
    expect(finisherNeeds(combo, [], "kick,kick,jab")).toEqual({ ready: false, left: "kick, then kick, then jab" });
    expect(finisherNeeds(combo, ["jab", "low_kick"], "kick,kick,jab")).toEqual({ ready: false, left: "kick, then jab" });
    expect(finisherNeeds(combo, ["low_kick", "high_kick"], "kick,kick,jab")).toEqual({ ready: false, left: "jab" });
    expect(finisherNeeds(combo, ["low_kick", "high_kick", "jab"], "kick,kick,jab").ready).toBe(true);
    expect(finisherNeeds(combo, ["jab", "jab"], "distinct:3")).toEqual({ ready: false, left: "2 more different moves" });
    expect(finisherNeeds(combo, ["jab", "low_kick", "high_kick"], "distinct:3").ready).toBe(true);
  });
});

describe("showing where a move lands (Josh 2026-12-02)", () => {
  it("lights the enemy row a line move runs along while it is under the pointer", () => {
    setup((unit, foe) => ({ ...turnOf(unit, foe), abilities: [...turnOf(unit, foe).abilities, { id: "cleave", name: "Impale", mp: 0, tp: 25, why: null, aim: "self" }] }));
    fireEvent.click(screen.getByRole("button", { name: "Warfare ▸" }));
    const before = document.querySelectorAll(".sp-grid--enemy .sp-cell.is-splash").length;
    fireEvent.mouseEnter(screen.getByRole("button", { name: /^Impale/ }));
    expect(document.querySelectorAll(".sp-grid--enemy .sp-cell.is-splash").length).toBe(before + 3);
    fireEvent.mouseLeave(screen.getByRole("button", { name: /^Impale/ }));
    expect(document.querySelectorAll(".sp-grid--enemy .sp-cell.is-splash").length).toBe(before);
  });

  it("gives an ailment's chance before the foe's resist (Josh 2026-12-02)", () => {
    setup((unit, foe) => ({ ...turnOf(unit, foe), abilities: [...turnOf(unit, foe).abilities, { id: "dusk_needle", name: "Dusk Needle", mp: 10, tp: 0, why: null, aim: "unit", targets: [foe], ailments: [{ status: "blind", chance: 41 }] }] }));
    fireEvent.click(screen.getByRole("button", { name: "Sorcery ▸" }));
    fireEvent.mouseEnter(screen.getByRole("button", { name: /^Dusk Needle/ }));
    expect(document.querySelector(".sp-command__about")!.textContent).toContain("Blind 41% before their resist");
  });
});
