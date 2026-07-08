import { describe, expect, it } from "vitest";
import { clampToSafeZone, isHardEscape } from "../../src/lib/sceneData";
import type { EditorZone, SceneBounds, SceneFloor, Vec3Tuple } from "../../src/types";

const bounds: SceneBounds = { lo: [-10, 0, -10], hi: [10, 8, 10] };
const floor: SceneFloor = { id: "floor-1", label: "Ground", yMin: 0, yMax: 8 };

describe("clampToSafeZone", () => {
  it("leaves a position inside the bounds unchanged", () => {
    const start: Vec3Tuple = [1, 2, 3];
    const result = clampToSafeZone(start, bounds, floor);
    expect(result.clamped).toBe(false);
    expect(result.position).toEqual(start);
  });

  it("clamps a position that escapes the horizontal bounds", () => {
    const result = clampToSafeZone([50, 2, 3], bounds, floor);
    expect(result.clamped).toBe(true);
    expect(result.position[0]).toBe(10);
    expect(result.reason).toBe("Boundary");
  });

  it("clamps a position that drops below the floor", () => {
    const result = clampToSafeZone([0, -4, 0], bounds, floor);
    expect(result.clamped).toBe(true);
    expect(result.position[1]).toBe(0);
    expect(result.reason).toBe("Floor limit");
  });

  it("pulls the player back into the nearest playable editor zone", () => {
    const playable: EditorZone = {
      id: "z1",
      label: "Arena",
      type: "playable",
      lo: [-2, 0, -2],
      hi: [2, 8, 2],
      enabled: true,
    };
    const result = clampToSafeZone([9, 2, 0], bounds, floor, [playable]);
    expect(result.clamped).toBe(true);
    expect(result.position[0]).toBeLessThanOrEqual(2);
    expect(result.reason).toBe("Playable area");
  });

  it("pushes the player out of a blocked editor zone", () => {
    const blocked: EditorZone = {
      id: "b1",
      label: "Lava",
      type: "blocked",
      lo: [-1, 0, -1],
      hi: [1, 8, 1],
      enabled: true,
    };
    const result = clampToSafeZone([0, 2, 0], bounds, floor, [blocked]);
    expect(result.clamped).toBe(true);
    expect(result.reason).toBe("Blocked area");
  });
});

describe("isHardEscape", () => {
  it("returns false for a point comfortably inside the bounds", () => {
    expect(isHardEscape([0, 4, 0], bounds, floor)).toBe(false);
  });

  it("returns false within the tolerance margin of the bounds", () => {
    expect(isHardEscape([10.5, 4, 0], bounds, floor)).toBe(false);
  });

  it("returns true well beyond the bounds", () => {
    expect(isHardEscape([100, 4, 0], bounds, floor)).toBe(true);
  });

  it("returns true when far outside every playable zone", () => {
    const playable: EditorZone = {
      id: "z1",
      label: "Arena",
      type: "playable",
      lo: [-2, 0, -2],
      hi: [2, 8, 2],
      enabled: true,
    };
    expect(isHardEscape([8, 4, 8], bounds, floor, [playable])).toBe(true);
  });
});
