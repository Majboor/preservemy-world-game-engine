import { describe, expect, it } from "vitest";
import {
  DEFAULT_THROTTLE_SPEED,
  MAX_THROTTLE_SPEED,
  MIN_THROTTLE_SPEED,
  clampThrottleSpeed,
  throttlePercent,
} from "../../src/lib/flightTuning";

describe("clampThrottleSpeed", () => {
  it("keeps values that are already in range", () => {
    expect(clampThrottleSpeed(1.5)).toBe(1.5);
    expect(clampThrottleSpeed(MIN_THROTTLE_SPEED)).toBe(MIN_THROTTLE_SPEED);
    expect(clampThrottleSpeed(MAX_THROTTLE_SPEED)).toBe(MAX_THROTTLE_SPEED);
  });

  it("clamps values below the minimum and above the maximum", () => {
    expect(clampThrottleSpeed(-5)).toBe(MIN_THROTTLE_SPEED);
    expect(clampThrottleSpeed(999)).toBe(MAX_THROTTLE_SPEED);
  });

  it("falls back to the default for non-finite input", () => {
    expect(clampThrottleSpeed(Number.NaN)).toBe(DEFAULT_THROTTLE_SPEED);
    expect(clampThrottleSpeed(Number.POSITIVE_INFINITY)).toBe(DEFAULT_THROTTLE_SPEED);
  });
});

describe("throttlePercent", () => {
  it("maps the range endpoints to 0 and 100", () => {
    expect(throttlePercent(MIN_THROTTLE_SPEED)).toBeCloseTo(0);
    expect(throttlePercent(MAX_THROTTLE_SPEED)).toBeCloseTo(100);
  });

  it("clamps out-of-range input before computing the percentage", () => {
    expect(throttlePercent(-10)).toBeCloseTo(0);
    expect(throttlePercent(1000)).toBeCloseTo(100);
  });

  it("returns a monotonically increasing percentage", () => {
    expect(throttlePercent(1.0)).toBeLessThan(throttlePercent(2.0));
  });
});
