import { describe, expect, it } from "vitest";
import {
  applySceneConfigToUrl,
  decodeSceneConfigFromHash,
  encodeSceneConfig,
  makeMarkerFromPlayer,
  makeSpotFromPlayer,
  makeTrajectoryPose,
} from "../../src/lib/shareConfig";
import type { GameConfig, PlayerSnapshot } from "../../src/types";

const sampleConfig: GameConfig = {
  bounds: { lo: [-5, -1, -5], hi: [5, 4, 5] },
  spawn: [0, 1, 0],
  spawnRotation: { yaw: 0.5, pitch: 0.1 },
  collectibles: [
    { id: "ring-1", label: "Ring", position: [1, 1, 1], yaw: 0.2, pitch: 0 },
  ],
  updatedAt: "2026-01-01T00:00:00.000Z",
};

const player: PlayerSnapshot = {
  x: 2,
  y: 3,
  z: 4,
  yaw: 1.25,
  speed: 1.1,
  boost: false,
  precision: false,
  floorId: "floor-1",
};

describe("encodeSceneConfig / decodeSceneConfigFromHash", () => {
  it("round-trips a config through the URL-safe base64 encoding", () => {
    const encoded = encodeSceneConfig(sampleConfig);
    // URL-safe base64 must not contain +, / or = padding.
    expect(encoded).not.toMatch(/[+/=]/);

    const decoded = decodeSceneConfigFromHash(`#scene=${encoded}`);
    expect(decoded?.spawn).toEqual([0, 1, 0]);
    expect(decoded?.bounds).toEqual(sampleConfig.bounds);
    expect(decoded?.collectibles?.[0].id).toBe("ring-1");
  });

  it("decodes a bare scene= hash without the leading marker query form", () => {
    const encoded = encodeSceneConfig(sampleConfig);
    const decoded = decodeSceneConfigFromHash(`scene=${encoded}`);
    expect(decoded?.spawn).toEqual([0, 1, 0]);
  });

  it("returns undefined for a hash without a scene payload", () => {
    expect(decodeSceneConfigFromHash("")).toBeUndefined();
    expect(decodeSceneConfigFromHash("#other=1")).toBeUndefined();
  });

  it("returns undefined for a corrupt payload instead of throwing", () => {
    expect(decodeSceneConfigFromHash("#scene=not-valid-base64-@@@")).toBeUndefined();
  });
});

describe("applySceneConfigToUrl", () => {
  it("writes the encoded scene into the URL hash", () => {
    const url = new URL("https://game.preservemy.world/");
    const result = applySceneConfigToUrl(url, sampleConfig);
    expect(result).toContain("#");
    const decoded = decodeSceneConfigFromHash(new URL(result).hash);
    expect(decoded?.spawn).toEqual([0, 1, 0]);
  });

  it("preserves other existing hash params", () => {
    const url = new URL("https://game.preservemy.world/#foo=bar");
    const result = applySceneConfigToUrl(url, sampleConfig);
    expect(new URL(result).hash).toContain("foo=bar");
  });
});

describe("player -> config helpers", () => {
  it("builds a spot at the player's position", () => {
    const spot = makeSpotFromPlayer(player, 0);
    expect(spot.id).toBe("spot-1");
    expect(spot.position).toEqual([2, 3, 4]);
    expect(spot.yaw).toBe(1.25);
  });

  it("builds a marker carrying the player's floor and a timestamp", () => {
    const marker = makeMarkerFromPlayer(player, 2);
    expect(marker.id).toBe("mark-3");
    expect(marker.floorId).toBe("floor-1");
    expect(() => new Date(marker.createdAt).toISOString()).not.toThrow();
  });

  it("builds a named trajectory pose", () => {
    const pose = makeTrajectoryPose(player, 4);
    expect(pose.name).toBe("recorded-5");
    expect(pose.position).toEqual([2, 3, 4]);
  });
});
