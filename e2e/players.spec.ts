import { expect, test } from "@playwright/test";

/**
 * The player page reads the crawler's database, which the suite deliberately
 * blanks (`DATABASE_URL: ""`). That makes the degraded state the one the suite
 * can assert on every run: a page that says it has nothing, rather than a 500 or
 * an empty table pretending to be a measurement.
 *
 * The populated path is exercised against a real Postgres in `src/lib/players.ts`
 * (rehearsal: stub crawl -> page render), because it needs crawl output the
 * committed fixtures do not contain.
 */
test.describe("player page", () => {
  test("the leaderboard says so when no crawl database is attached", async ({ page }) => {
    const response = await page.goto("/players");
    await expect(page).toHaveURL(/\/players$/);
    await expect(page).toHaveTitle(/^Players\b/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/players$/);

    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(/1,000 in Europe/i);
    await expect(page.getByText(/No crawl data is attached here/)).toBeVisible();
    // No ladder rows: the site header has its own list, so scope to the page body.
    await expect(page.locator("ol li")).toHaveCount(0);
  });

  test("old leaderboard links permanently redirect with filters intact", async ({ request }) => {
    const filters = "?region=KR&page=2&q=Name%23TAG";
    const response = await request.get(`/leaderboards${filters}`, { maxRedirects: 0 });

    expect(response.status()).toBe(308);
    const target = new URL(response.headers().location ?? "", response.url());
    expect(target.pathname + target.search).toBe(`/players${filters}`);
  });

  test("says plainly that no crawl database is attached", async ({ page }) => {
    const response = await page.goto("/players/puuid-that-was-never-crawled");

    expect(response?.status()).toBe(200);
    await expect(page.getByText(/No crawl data is attached here/)).toBeVisible();
    await expect(page.getByRole("link", { name: /Back to Players/ })).toHaveAttribute("href", "/players");
    await page.getByText("PUUID", { exact: true }).click();
    await expect(page.getByText("puuid-that-was-never-crawled", { exact: false })).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: "Recent matches" })).toHaveCount(0);
  });
});
