import { describe, expect, it } from "vitest";
import { defaultPropCollidable, resolvePropCollisions } from "../../src/lib/propCollision";
import type { CreativeProp, CreativePropKind, Vec3Tuple } from "../../src/types";

function makeProp(overrides: Partial<CreativeProp> = {}): CreativeProp {
  return {
    id: "p1",
    label: "Prop",
    kind: "cube",
    position: [0, 0, 0],
    rotation: { x: 0, y: 0, z: 0 },
    scale: [1, 1, 1],
    color: "#ffffff",
    enabled: true,
    ...overrides,
  };
}

describe("defaultPropCollidable", () => {
  it("treats solid building blocks as collidable", () => {
    const solid: CreativePropKind[] = ["cube", "platform", "wall", "ramp"];
    for (const kind of solid) expect(defaultPropCollidable(kind)).toBe(true);
  });

  it("treats decorative props as non-collidable", () => {
    const decorative: CreativePropKind[] = ["light", "portal", "beacon"];
    for (const kind of decorative) expect(defaultPropCollidable(kind)).toBe(false);
  });
});

describe("resolvePropCollisions", () => {
  const floorId = "floor-1";

  it("leaves a position untouched when there are no props", () => {
    const start: Vec3Tuple = [5, 5, 5];
    const result = resolvePropCollisions(start, [], floorId);
    expect(result.collided).toBe(false);
    expect(result.position).toEqual(start);
    expect(result.prop).toBeUndefined();
  });

  it("does not collide when the point is clearly outside the prop", () => {
    const result = resolvePropCollisions([10, 0, 10], [makeProp()], floorId);
    expect(result.collided).toBe(false);
  });

  it("pushes the player out of a solid cube it is inside", () => {
    const result = resolvePropCollisions([0, 0, 0], [makeProp()], floorId);
    expect(result.collided).toBe(true);
    expect(result.prop?.id).toBe("p1");
    // After resolution the point must sit outside the cube's half-extents.
    const outside = Math.abs(result.position[0]) > 0.3
      || Math.abs(result.position[1]) > 0.3
      || Math.abs(result.position[2]) > 0.3;
    expect(outside).toBe(true);
  });

  it("ignores disabled props", () => {
    const result = resolvePropCollisions([0, 0, 0], [makeProp({ enabled: false })], floorId);
    expect(result.collided).toBe(false);
  });

  it("ignores non-collidable prop kinds", () => {
    const result = resolvePropCollisions([0, 0, 0], [makeProp({ kind: "light" })], floorId);
    expect(result.collided).toBe(false);
  });

  it("respects an explicit collidable override", () => {
    const result = resolvePropCollisions([0, 0, 0], [makeProp({ collidable: false })], floorId);
    expect(result.collided).toBe(false);
  });

  it("only collides with props on the matching floor", () => {
    const otherFloor = resolvePropCollisions([0, 0, 0], [makeProp({ floorId: "floor-2" })], floorId);
    expect(otherFloor.collided).toBe(false);

    const sameFloor = resolvePropCollisions([0, 0, 0], [makeProp({ floorId })], floorId);
    expect(sameFloor.collided).toBe(true);
  });

  it("handles an undefined prop list gracefully", () => {
    const start: Vec3Tuple = [1, 2, 3];
    const result = resolvePropCollisions(start, undefined, floorId);
    expect(result.collided).toBe(false);
    expect(result.position).toEqual(start);
  });
});
