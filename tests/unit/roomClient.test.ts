import { afterEach, describe, expect, it } from "vitest";
import {
  buildManifestShareUrl,
  currentRoomFromUrl,
  defaultRoomServer,
} from "../../src/lib/roomClient";

function setLocation(path: string) {
  window.history.pushState({}, "", path);
}

afterEach(() => {
  setLocation("/");
});

describe("defaultRoomServer", () => {
  it("targets the current host on the room-server port", () => {
    expect(defaultRoomServer()).toBe(`http://${window.location.hostname}:8765`);
  });
});

describe("currentRoomFromUrl", () => {
  it("returns undefined when no room param is present", () => {
    setLocation("/");
    expect(currentRoomFromUrl()).toBeUndefined();
  });

  it("reads the room id and falls back to the default server", () => {
    setLocation("/?room=alpha");
    const room = currentRoomFromUrl();
    expect(room?.roomId).toBe("alpha");
    expect(room?.serverUrl).toBe(defaultRoomServer());
  });

  it("reads an explicit server override", () => {
    setLocation("/?room=alpha&server=http://example.com:9000");
    const room = currentRoomFromUrl();
    expect(room?.roomId).toBe("alpha");
    expect(room?.serverUrl).toBe("http://example.com:9000");
  });
});

describe("buildManifestShareUrl", () => {
  it("adds the manifest url and clears the hash", () => {
    setLocation("/#scene=abc");
    const url = new URL(buildManifestShareUrl("https://cdn.example/map.json"));
    expect(url.searchParams.get("manifest")).toBe("https://cdn.example/map.json");
    expect(url.hash).toBe("");
  });

  it("includes room parameters when a room is supplied", () => {
    setLocation("/");
    const url = new URL(
      buildManifestShareUrl("https://cdn.example/map.json", {
        roomId: "alpha",
        serverUrl: "http://example.com:9000",
      }),
    );
    expect(url.searchParams.get("room")).toBe("alpha");
    expect(url.searchParams.get("server")).toBe("http://example.com:9000");
  });
});
