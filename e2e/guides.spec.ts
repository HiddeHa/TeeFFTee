import { expect, test } from "@playwright/test";

const questions = [
  ["Rod and Belt", "Beginner", "item-economy", "make Morellonomicon on a unit that hits them early"],
  ["AP or AD", "Beginner", "opener-ap-or-ad", "keep your current carry if the replacement makes you weaker"],
  ["betwiste reroll", "Gevorderd", "reroll-or-move-on", "Stop chasing three stars and buy upgrades"],
  ["zwak bord 4-2", "Beginner", "roll-or-level", "Stop rolling when your tank survives long enough"],
  ["levelen", "Beginner", "roll-or-level", "If an extra defender can play immediately and protect your carry, buy the level"],
  ["tierlijst", "Beginner", "reading-a-tier-list", "Check the units, dates and ranks behind each rating"],
] as const;

for (const width of [360, 1440]) {
  test.describe(`Guides at ${width}px`, () => {
    test.use({ viewport: { width, height: width === 360 ? 800 : 960 }, hasTouch: width === 360, isMobile: width === 360 });

    for (const [query, level, slug, advice] of questions) {
      test(query, async ({ page }, info) => {
        await page.goto("/guides");
        await page.getByRole("searchbox", { name: "What do you need to decide?" }).fill(query);
        await page.getByRole("combobox", { name: "Level" }).selectOption({ label: level });
        await expect(page.getByRole("status").filter({ hasText: / of \d+ guides/ })).toHaveText(
          query === "AP or AD" ? /^[12] of / : /^1 of /,
        );
        const card = page.getByRole("link").filter({ has: page.getByRole("heading", { level: 3 }) }).first();
        await expect(card).toHaveAttribute("href", `/guides/${slug}`);
        if (query === "AP or AD") await page.screenshot({ path: info.outputPath(`search-${width}.png`) });
        await expect(card).toContainText("Patch 19.2");
        await card.click();
        await expect(page).toHaveURL(`/guides/${slug}`);
        await expect(page.getByText("Patch 19.2", { exact: true }).first()).toBeVisible();
        const answer = page.locator("section").filter({ has: page.getByRole("heading", { name: /Quick answer.*Advice/i }) });
        await expect(answer.getByText(advice)).toBeVisible();
        await expect(answer).toBeInViewport({ ratio: 1 });
        await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
        if (query === "betwiste reroll") {
          await expect(page.getByRole("region", { name: "Key numbers" })).toContainText("19.1 reference per shop slot");
          await page.screenshot({ path: info.outputPath(`reroll-${width}.png`) });
        }
        if (query === "tierlijst") {
          const missing = page.locator("#labels");
          await expect(missing.getByText(/Treat missing data as unknown, not zero/)).toBeVisible();
          await missing.scrollIntoViewIfNeeded();
          await page.screenshot({ path: info.outputPath(`missing-${width}.png`) });
        }
      });
    }

    for (const path of ["ap", "ad"]) {
      test(`old ${path} bookmark`, async ({ page }) => {
        await page.goto(`/guides/${path}-flex-fast-8-9`);
        await expect(page).toHaveURL(`/guides/opener-ap-or-ad#${path}`);
        await expect(page.locator(`#${path}`)).toBeInViewport();
      });
    }

    test("historical advice stays in the archive", async ({ page }, info) => {
      await page.goto("/guides");
      const archive = page.locator("section").filter({ has: page.getByRole("heading", { name: "Archive" }) });
      await expect(archive.getByText(/Historical advice and results/)).toBeVisible();
      const old = archive.locator('a[href="/guides/fast-9-when-to-go"]');
      await expect(old).toContainText("Patch 19.1c");
      await old.click();
      await expect(page.getByText(/Archive · Patch 19.1c/).first()).toBeInViewport();
      await expect(page.getByText(/Not current advice/)).toBeVisible();
      await page.screenshot({ path: info.outputPath(`archive-${width}.png`) });
      await page.getByRole("link", { name: /See current lessons/ }).click();
      await expect(page).toHaveURL("/guides");
    });
  });
}
