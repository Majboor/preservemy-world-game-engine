import { defineConfig } from "vitest/config";

// Dedicated Vitest config kept separate from vite.config.ts so the game's
// Spark WASM transform plugin and dev-server options don't affect the test run.
export default defineConfig({
  test: {
    // jsdom gives the browser-oriented helpers (document, atob/btoa, URL, ...)
    // that the pure library modules under test rely on.
    environment: "jsdom",
    globals: true,
    include: ["tests/unit/**/*.test.ts"],
    coverage: {
      provider: "v8",
      include: ["src/lib/**/*.ts"],
      reporter: ["text", "json-summary"],
    },
  },
});
