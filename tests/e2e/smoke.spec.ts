import { expect, test } from "@playwright/test";

test.describe("Myworld Flight boot smoke test", () => {
  test("loads the app shell and start overlay without runtime errors", async ({ page }) => {
    const pageErrors: string[] = [];
    page.on("pageerror", (error) => pageErrors.push(error.message));

    await page.goto("/", { waitUntil: "domcontentloaded" });

    // The document title comes from index.html and confirms we hit the app.
    await expect(page).toHaveTitle(/Myworld Flight/i);

    // React must mount into #root.
    const root = page.locator("#root");
    await expect(root).toBeAttached();
    await expect(root.locator(":scope > *")).toHaveCount(1, { timeout: 30_000 });

    // The startup overlay renders its heading regardless of WebGL support,
    // so it is a stable signal that the game booted.
    await expect(
      page.getByText("Experimental 3D reconstruction demo"),
    ).toBeVisible({ timeout: 30_000 });

    // No uncaught exceptions should have surfaced during boot.
    expect(pageErrors, pageErrors.join("\n")).toEqual([]);
  });

  test("exposes the primary start actions", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });

    // The overlay offers navigation actions; "Watch route" is always rendered.
    await expect(
      page.getByRole("button", { name: /watch route/i }),
    ).toBeVisible({ timeout: 30_000 });

    // Once assets resolve, a Play/loading affordance is present too.
    await expect(
      page.getByRole("button", { name: /play|loading/i }).first(),
    ).toBeVisible({ timeout: 30_000 });
  });
});
