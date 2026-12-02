import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import StatusWords from "./StatusWords";

describe("statuses marked in ability text (Josh 2026-12-02)", () => {
  it("sets off each status with a hover saying what it does", () => {
    const { container } = render(<StatusWords text="Needs a shield: the column gains Guard Up for 300 ticks, and foes may Stun." />);
    const marked = [...container.querySelectorAll(".sp-status-word")].map((x) => x.textContent);
    expect(marked).toEqual(["Guard Up", "Stun"]);
    expect(container.querySelector(".sp-status-word")!.getAttribute("title")).toMatch(/^Guard Up: /);
    expect(container.textContent).toBe("Needs a shield: the column gains Guard Up for 300 ticks, and foes may Stun.");
  });
});
