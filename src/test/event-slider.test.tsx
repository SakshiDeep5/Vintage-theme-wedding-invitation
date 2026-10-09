import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { EventSlider } from "@/components/sections/EventSlider";

afterEach(cleanup);
describe("Wedding event navigation", () => {
  it("advances from Haldi to Mehendi with the next arrow", () => {
    render(<EventSlider />);
    fireEvent.click(screen.getByRole("button", { name: "Next event" }));
    expect(screen.getByRole("button", { name: "Show Mehendi" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("group", { name: "2 of 5: Mehendi" })).toBeInTheDocument();
  });
  it("intentionally wraps from Haldi to Reception with the previous arrow", () => {
    render(<EventSlider />);
    fireEvent.click(screen.getByRole("button", { name: "Previous event" }));
    expect(screen.getByRole("group", { name: "5 of 5: Reception" })).toBeInTheDocument();
  });
  it("navigates directly to Wedding Ceremony and synchronizes the active dot", () => {
    render(<EventSlider />);
    fireEvent.click(screen.getByRole("button", { name: "Show Wedding Ceremony" }));
    expect(screen.getByRole("group", { name: "4 of 5: Wedding Ceremony" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Show Wedding Ceremony" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "Show Haldi" })).toHaveAttribute("aria-pressed", "false");
  });
  it("supports keyboard navigation", () => {
    render(<EventSlider />);
    fireEvent.keyDown(screen.getByRole("region", { name: "Wedding celebrations" }), { key: "ArrowRight" });
    expect(screen.getByRole("group", { name: "2 of 5: Mehendi" })).toBeInTheDocument();
  });
  it("changes events on horizontal swipes but not vertical gestures", () => {
    render(<EventSlider />);
    const slider = screen.getByRole("region", { name: "Wedding celebrations" });
    fireEvent.touchStart(slider, { touches: [{ clientX: 200, clientY: 100 }] });
    fireEvent.touchEnd(slider, { changedTouches: [{ clientX: 100, clientY: 110 }] });
    expect(screen.getByRole("group", { name: "2 of 5: Mehendi" })).toBeInTheDocument();
    fireEvent.touchStart(slider, { touches: [{ clientX: 200, clientY: 100 }] });
    fireEvent.touchEnd(slider, { changedTouches: [{ clientX: 180, clientY: 250 }] });
    expect(screen.getByRole("group", { name: "2 of 5: Mehendi" })).toBeInTheDocument();
  });
});