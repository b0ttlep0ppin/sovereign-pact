import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Content, sovereignPact as g, Testing } from "@vibepulse/shared/games/sovereign-pact";
import Works, { costText } from "./Works";
const { calm, campaign } = Testing;


const FARM = Content.BUILDING_BY_ID.get("farm")!;
const GRANARY = Content.PROJECT_BY_ID.get("granary")!;

function town() {
  const s = calm(campaign(2, 3));
  s.houses[0]!.gold = 500;
  s.houses[0]!.stores = { ...s.houses[0]!.stores, timber: 40, stone: 40 };
  s.commons.gold = 100;
  return s;
}

describe("building", () => {
  it("builds a House building at its price, and cancels this Year's work", () => {
    const s = town();
    const sendMove = vi.fn();
    const view = g.view(s, "p1");
    const { rerender } = render(<Works view={view} sendMove={sendMove} canAct part="house" />);
    const farm = view.mine!.builds.find((b) => b.id === "farm")!;
    const row = screen.getByText(FARM.name).closest("li")!;
    fireEvent.click(within(row).getByRole("button", { name: `Build, ${costText(farm.cost!)}` }));
    expect(sendMove).toHaveBeenCalledWith({ type: "build", building: "farm" });
    const r = g.applyMove(s, "p1", { type: "build", building: "farm" });
    if (!r.ok) throw new Error(r.error);
    rerender(<Works view={g.view(r.state, "p1")} sendMove={sendMove} canAct part="house" />);
    fireEvent.click(within(screen.getByText(FARM.name).closest("li")!).getByRole("button", { name: /Cancel/ }));
    expect(sendMove).toHaveBeenCalledWith({ type: "unbuild", building: "farm" });
  });

  it("pledges to a Commons project and proposes spending the Commons on it", () => {
    const s = town();
    const sendMove = vi.fn();
    render(<Works view={g.view(s, "p1")} sendMove={sendMove} canAct part="commons" />);
    const row = screen.getByText(GRANARY.name).closest("li")!;
    fireEvent.change(within(row).getByLabelText("Gold"), { target: { value: "5" } });
    fireEvent.click(within(row).getByRole("button", { name: "Pledge" }));
    expect(sendMove).toHaveBeenCalledWith({ type: "pledge", project: "granary", give: { gold: 5 } });
    fireEvent.click(within(row).getByRole("button", { name: "Propose the Commons pay" }));
    expect(sendMove).toHaveBeenCalledWith({ type: "propose", project: "granary", host: 0 });
  });

  it("offers no buttons once sealed", () => {
    render(<Works view={g.view(town(), "p1")} sendMove={() => {}} canAct={false} part="house" />);
    const row = screen.getByText(FARM.name).closest("li")!;
    expect((within(row).getByRole("button") as HTMLButtonElement).disabled).toBe(true);
    render(<Works view={g.view(town(), "p1")} sendMove={() => {}} canAct={false} part="commons" />);
    expect(screen.queryByRole("button", { name: "Pledge" })).toBeNull();
  });

  it("shows what the Commons holds on its own page (Josh 2026-11-11)", () => {
    const s = town();
    s.commons.gold = 27;
    s.commons.stores = { grain: 7 };
    render(<Works view={g.view(s, "p1")} sendMove={() => {}} canAct part="commons" />);
    const stock = screen.getByRole("list", { name: "The Commons holds" });
    expect(stock.textContent).toContain("27 Gold");
    expect(stock.textContent).toContain("7 Grain");
    expect(screen.queryByText(FARM.name)).toBeNull();
  });

  it("gives Gold and materials to the Commons (Josh 2026-11-11)", () => {
    const sendMove = vi.fn();
    render(<Works view={g.view(town(), "p1")} sendMove={sendMove} canAct part="commons" />);
    const gift = screen.getByRole("group", { name: "Give to the Commons" });
    fireEvent.change(within(gift).getByLabelText("Give gold"), { target: { value: "5" } });
    fireEvent.click(within(gift).getByRole("button", { name: "Give to the Commons" }));
    expect(sendMove).toHaveBeenCalledWith({ type: "donate", give: { gold: 5 } });
  });
});

describe("the Altar of Offerings (Josh 2026-11-03: sacrifice small stuff for an expedition bonus)", () => {
  it("offers Grain, a recruit or blood once the altar stands, and then says what was laid", () => {
    const s = town();
    s.houses[0]!.stores.grain = 40;
    expect(g.view(s, "p1").mine!.altar).toBeNull();
    s.commons.built.altar_of_offerings = 1;
    const sendMove = vi.fn();
    const { rerender } = render(<Works view={g.view(s, "p1")} sendMove={sendMove} canAct part="commons" />);
    const altar = screen.getByRole("region", { name: "The Altar of Offerings" });
    fireEvent.click(within(within(altar).getByText("Lay Grain").closest("li")!).getByRole("button", { name: "Offer" }));
    expect(sendMove).toHaveBeenCalledWith({ type: "altar", gift: "grain" });
    const r = g.applyMove(s, "p1", { type: "altar", gift: "grain" });
    if (!r.ok) throw new Error(r.error);
    rerender(<Works view={g.view(r.state, "p1")} sendMove={sendMove} canAct part="commons" />);
    expect(within(screen.getByRole("region", { name: "The Altar of Offerings" })).getByText(/Every battle opens with 15 TP/)).toBeTruthy();
  });
});

describe("the Commons Council (Josh 2026-11-03: debated by the players)", () => {
  it("proposes the Commons pay for a project sited in a chosen House's district, and moves a levy", () => {
    const s = town();
    const sendMove = vi.fn();
    render(<Works view={g.view(s, "p1")} sendMove={sendMove} canAct part="commons" />);
    const row = screen.getByText(GRANARY.name).closest("li")!;
    expect(within(row).getByText(new RegExp(`Host's perk: ${GRANARY.host!.text.replace(/[+]/g, "\\+")}`))).toBeTruthy();
    fireEvent.change(within(row).getByLabelText("Site it in"), { target: { value: "1" } });
    fireEvent.click(within(row).getByRole("button", { name: "Propose the Commons pay" }));
    expect(sendMove).toHaveBeenCalledWith({ type: "propose", project: "granary", host: 1 });
    fireEvent.click(screen.getByRole("button", { name: /Move a levy/ }));
    expect(sendMove).toHaveBeenCalledWith({ type: "levy" });
  });
});

describe("Year orders (Josh 2026-11-03: only Year orders)", () => {
  it("lists a standing building's orders with their price, and gives one for a chosen Scion", () => {
    const s = town();
    s.houses[0]!.buildings = { training_ground: 1, forge: 1 };
    s.houses[0]!.stores = { ...s.houses[0]!.stores, iron: 30 };
    const sendMove = vi.fn();
    render(<Works view={g.view(s, "p1")} sendMove={sendMove} canAct part="house" />);
    const forge = screen.getByRole("list", { name: "Forge orders" });
    expect(within(forge).getByText(/Craft a Common piece/)).toBeTruthy();
    expect(within(forge).queryByText(/Craft a Fine piece/)).toBeNull();
    fireEvent.click(within(forge).getByRole("button", { name: "Order" }));
    expect(sendMove).toHaveBeenCalledWith({ type: "order", building: "forge", order: "craft" });
    // Josh 2026-12-06: the Forge's piece can be pointed at a weapon type or an armor class.
    fireEvent.change(within(forge).getByLabelText("Make"), { target: { value: "heavy" } });
    fireEvent.click(within(forge).getByRole("button", { name: "Order" }));
    expect(sendMove).toHaveBeenCalledWith({ type: "order", building: "forge", order: "craft", pick: "heavy" });
    const drill = screen.getByRole("list", { name: "Training Ground orders" });
    const mine = s.people.filter((p) => p.host === 0 && p.status === "scion");
    fireEvent.change(within(drill).getByLabelText("For"), { target: { value: String(mine[1]!.id) } });
    fireEvent.click(within(drill).getByRole("button", { name: "Order" }));
    expect(sendMove).toHaveBeenCalledWith({ type: "order", building: "training_ground", order: "drill", person: mine[1]!.id });
  });
  it("says on the card when a building's order is given, and why one can't be (Josh 2026-12-06)", () => {
    let s = town();
    s.houses[0]!.buildings = { lumber_camp: 1, farm: 1 };
    s.houses[0]!.gold = 15;
    const r = g.applyMove(s, "p1", { type: "order", building: "lumber_camp", order: "lumber_camp_nightshift" });
    if (!r.ok) throw new Error(r.error);
    s = r.state;
    render(<Works view={g.view(s, "p1")} sendMove={vi.fn()} canAct part="house" />);
    const camp = screen.getByRole("list", { name: "Lumber Camp orders" });
    expect(within(camp).getByText("Given this Year")).toBeTruthy();
    expect(within(camp).queryByRole("button", { name: "Order" })).toBeNull();
    const farm = screen.getByRole("list", { name: "Farm orders" });
    expect(within(farm).getByText("That takes 10 Gold, and you have 5.")).toBeTruthy();
  });
});
