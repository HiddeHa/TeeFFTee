import { devices, expect, test, type Locator } from "@playwright/test";

import { championTile, hex, progress } from "./builder";

test.beforeEach(async ({ page }) => {
  // Remote artwork is not needed for these interactions.
  await page.route("**/*", (route) =>
    route.request().resourceType() === "image" ? route.abort() : route.continue(),
  );
});

for (const mode of ["keyboard", "touch"] as const) {
  test.describe(`Build tools without dragging: ${mode}`, () => {
    const { viewport, hasTouch, isMobile, userAgent } = devices["Pixel 7"];
    test.use(mode === "touch" ? { viewport, hasTouch, isMobile, userAgent } : {});

    async function activate(control: Locator) {
      if (mode === "touch") return control.tap();
      await control.press("Enter");
    }

    test("Team Builder keeps moves and removals in the URL", async ({ page }) => {
      await page.goto("/teambuilder");
      const start = hex(page, 0);
      const end = hex(page, 1);
      // The pool renders before hydration. Retry only while the board is empty.
      await expect(async () => {
        if (await progress(page).innerText().then((text) => text.startsWith("0 of"))) {
          await activate(championTile(page, "Elise"));
        }
        await expect(start).toHaveAccessibleName(/Elise — 1 star/, { timeout: 1000 });
      }).toPass({ timeout: 15000 });
      await activate(start);
      const destination = page.locator("select[name=destination]");
      if (mode === "touch") {
        // Playwright cannot tap inside the OS-native option picker.
        await destination.selectOption("1");
      } else {
        await destination.press("ArrowDown");
        await page.keyboard.press("Tab");
        await expect(page.getByRole("button", { name: "Move", exact: true })).toBeFocused();
      }
      await activate(page.getByRole("button", { name: "Move", exact: true }));
      await expect(end).toHaveAccessibleName(/Elise — 1 star/);
      await page.reload();
      await expect(start).toHaveAccessibleName(/Empty hex/);
      await expect(end).toHaveAccessibleName(/Elise — 1 star/);
      await activate(end);
      await activate(page.getByRole("button", { name: "Remove champion" }));
      await expect(page).toHaveURL("/teambuilder");
      await page.reload();
      await expect(progress(page)).toContainText("0 of 28 hexes filled");
    });

    test("Tier List Maker saves the tier and unranking in this browser", async ({ page }) => {
      await page.goto("/tier-lists");
      const button = (name: string) => page.getByRole("button", { name, exact: true });
      await activate(button("Create a unit list"));
      const name = page.getByPlaceholder("Name your unit list");
      if (mode === "touch") await name.fill("My picks");
      else await name.pressSequentially("My picks");
      await activate(button("Create list"));

      const card = page.locator('button[data-card][title^="Elise"]');
      const tier = (letter: string) => page.locator("div.flex.border-b").filter({
        has: page.getByText(letter, { exact: true }),
      }).locator(card);
      const pool = page.locator("div:has(> div > h2)").filter({
        has: page.getByRole("heading", { name: /^Unranked/i }),
      });
      await activate(card);
      if (mode === "keyboard") await expect(button("Place in tier S")).toBeFocused();
      await activate(button("Place in tier S"));
      await expect(tier("S")).toBeVisible();
      await activate(card);
      if (mode === "keyboard") {
        await page.keyboard.press("Tab");
        await expect(button("Place in tier A")).toBeFocused();
      }
      await activate(button("Place in tier A"));
      await expect(tier("A")).toBeVisible();
      await page.reload();
      await expect(page.getByLabel("List name")).toHaveValue("My picks");
      await expect(tier("A")).toBeVisible();
      await activate(card);
      await activate(button("Unrank"));
      await expect(tier("A")).toHaveCount(0);
      await page.reload();
      await expect(page.getByLabel("List name")).toHaveValue("My picks");
      await expect(pool.locator(card)).toBeVisible();
    });
  });
}
