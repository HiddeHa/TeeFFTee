import { expect, test } from "@playwright/test";

for (const width of [360, 1440]) {
  test.describe(`Public navigation at ${width}px`, () => {
    test.use({ viewport: { width, height: 800 } });

    test("site search links to all three categories and supports keyboard navigation", async ({ page }) => {
      await page.goto("/about");
      const search = page.getByRole("search", { name: "Site" });
      const input = search.getByRole("searchbox");
      await input.fill("   ");
      await expect(search.getByRole("link")).toHaveCount(0);
      await input.fill("zzzzzzzz");
      await expect(search.getByText(/No results/)).toBeVisible();
      await input.fill("hyperpop reroll");
      await expect(search.locator('a[href="/meta/hyperpop-reroll"]')).toBeVisible();
      await input.fill("item economy");
      await expect(search.locator('a[href="/guides/item-economy"]')).toBeVisible();
      await input.press("ArrowDown");
      await page.keyboard.press("Escape");
      await expect(input).toBeFocused();
      await expect(search.getByRole("link")).toHaveCount(0);
      await input.fill("ELISE");
      await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
      await input.press("ArrowDown");
      await expect(search.locator('a[href="/set-19/units/elise"]')).toBeFocused();
      await page.keyboard.press("Enter");
      await expect(page).toHaveURL("/set-19/units/elise");
    });

    test("Escape closes the menu and restores keyboard focus", async ({ page }) => {
      await page.goto("/login");
      const nav = page.getByRole("navigation", { name: "Main", exact: true });
      const menu = nav.locator("summary");
      await menu.press("Enter");
      await page.keyboard.press("Tab");
      await expect(nav.locator("details a:focus")).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(menu).toBeFocused();
      await expect(nav.locator("details[open]")).toHaveCount(0);
    });

    for (const [section, path, slug, heading] of [
      ["Meta", "/meta", "full-ionic-spark", "The board"],
      ["Guides", "/guides", "reading-a-tier-list", "Common mistakes"],
    ] as const) {
      test(`${section} opens a detail page without horizontal overflow`, async ({ page }) => {
        await page.goto("/about");
        const nav = page.getByRole("navigation", { name: "Main", exact: true });
        if (width === 360) await nav.locator("summary").press("Enter");
        await nav.getByRole("link", { name: section, exact: true }).press("Enter");
        await expect(page).toHaveURL(path);
        await expect(nav.locator("details[open]")).toHaveCount(0);
        const detail = `${path}/${slug}`;
        const card = page.locator(`main a[href="${detail}"]`).first();
        await expect(card).toBeVisible();
        await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
        await card.press("Enter");
        await expect(page).toHaveURL(detail);
        await expect(page.getByRole("heading", { name: heading })).toBeVisible();
        await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
      });
    }
  });
}
