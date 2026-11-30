// How a Vibe Pulse table seats and paces the game (DECISIONS 9g, 9i).
import { describe, expect, it } from "vitest";
import sovereignPact from "./index.ts";

describe("the game at a Vibe Pulse table", () => {
  it("fills a table started alone to two Houses", () => {
    expect(sovereignPact.fillTo?.({})).toBe(2);
  });

  it("starts with no turn clock, and gives minutes a turn when a host picks one (Josh 2026-11-30)", () => {
    expect(sovereignPact.startPace).toBe("relaxed");
    expect(sovereignPact.turnSeconds).toBeGreaterThanOrEqual(120);
  });
});
