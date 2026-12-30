import { expect, test } from "@playwright/test";
import { comps } from "@/content/comps";
import { site } from "@/content/site";

const published = comps.filter((comp) => comp.published && comp.setNumber === site.setNumber);

for (const width of [360, 1440]) {
  test(`comp details fit ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: width === 360 ? 800 : 960 });
    expect(published.length).toBeGreaterThan(0);
    for (const { slug, name } of published) {
      const response = await page.goto(`/meta/${slug}`, { waitUntil: "domcontentloaded" });
      expect(response?.status(), slug).toBe(200);
      await expect(page.locator("main h1")).toHaveText(name);
      await page.evaluate(() => document.fonts.ready.then(() => undefined));
      const actual = await page.evaluate(() => document.documentElement.scrollWidth);
      expect.soft(actual, slug).toBe(width);
    }
  });
}
