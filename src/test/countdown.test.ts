import { describe, expect, it } from "vitest";
import { getRemaining } from "@/hooks/useCountdown";

describe("Wedding countdown", () => {
  it("counts down a second and carries across minute boundaries", () => {
    const target = 90061000;
    expect(getRemaining(target, 0)).toEqual({
      done: false,
      days: 1,
      hours: 1,
      minutes: 1,
      seconds: 1,
    });
    expect(getRemaining(target, 2000)).toEqual({
      done: false,
      days: 1,
      hours: 1,
      minutes: 0,
      seconds: 59,
    });
  });
  it("stops at zero when the wedding time arrives", () => {
    expect(getRemaining(1000, 2000)).toEqual({
      done: true,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    });
  });
});
