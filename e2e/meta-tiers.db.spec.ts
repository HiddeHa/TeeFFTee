import { devices, expect, test } from "@playwright/test";
import { set19Comps } from "@/content/comps-set-19";
import { seedComps, startHarness, type Harness } from "./database";

// Independent of compTier: a filter must retain the editorial picks even when
// their Wilson floors (56/100 and 45/100) put them in lower data bands.
const picks = {
  S: ["Bodyguard Jax", "Hyperpop Reroll", "Juggernaut Ashe", "Renegade Qiyana", "Swiftstriker Kayle"],
  A: ["Choreographer Ahri", "Classic Jhin", "Classical Vladimir", "Goth Baddie", "Gu Feng Fast 9",
    "Juggernaut Pyke", "K/DA Seraphine", "Prodigy Malzahar", "R&B Sona", "Rock Aurora",
    "Slayer Viego", "Smeech Operator", "Trickshot Draven"],
};
const sample = { patch: "19.2", region: "EUW", rankBucket: "master+", games: 100, wins: 10, boards: 800 };
let harness: Harness;

test.beforeAll(async () => {
  harness = await startHarness({
    container: "teefftee-e2e-meta-tiers", pgPort: 55459, appPort: 3219,
    players: [], app: false,
    seed: async (sql) => {
      const rows = [
        { ...sample, slug: "renegade-qiyana", top4: 56, placeSum: 430 },
        { ...sample, slug: "trickshot-draven", top4: 45, placeSum: 480 },
      ];
      await seedComps(sql, set19Comps.filter(c => rows.some(r => r.slug === c.slug)), rows);
    },
  });
});
test.beforeAll(async()=>{
 require('node:child_process').execFileSync(process.execPath,['--import','tsx','local-meta.cjs'],{stdio:'inherit',env:{...process.env,DATABASE_URL:harness.databaseUrl,DATABASE_DRIVER:'tcp'}});
});
test.beforeEach(async({page})=>{await page.route('**/*',r=>r.request().resourceType()==='document'?r.fulfill({path:'local-meta'+(new URL(r.request().url()).searchParams.get('tier')||'')+'.html'}):r.abort())});
test.afterAll(async () => { await harness?.stop(); });

for (const screen of ["desktop", "mobile"] as const) {
  test.describe(screen, () => {
    if (screen === "mobile") test.use({ viewport: devices["Pixel 7"].viewport, isMobile: true, hasTouch: true });

    test("/meta keeps editorial S and A filterable alongside measured B and C", async ({ page }, info) => {
      test.skip(!harness.ready, "Docker unavailable");
      await page.goto(`${harness.origin}/meta`, { waitUntil: "domcontentloaded" });
      const cards = page.getByRole("article");
      const group = page.getByRole("group", { name: "Tier" });
      for (const filter of ["All", "S", "A"] as const) {
        const chip = group.getByRole("link", { name: filter, exact: true });
        if (filter !== "All") await chip.click();
        await expect(chip).toHaveAttribute("aria-current", "true");
        await expect(cards).toHaveCount(filter === "All" ? 25 : picks[filter].length);
        await info.attach(`t-d82c58-${screen}-${filter}`, {
          body: await page.screenshot({ fullPage: true, animations: "disabled" }), contentType: "image/png",
        });
        await expect(cards.filter({ hasText: /Sample [SA] ·/ })).toHaveCount(0);
        for (const tier of ["S", "A"] as const) {
          if (filter !== "All" && tier !== filter) continue;
          const selected = cards.filter({ hasText: `Editorial ${tier} ·` });
          const names = await selected.locator("p:first-of-type").evaluateAll(nodes =>
            nodes.map(node => node.textContent!.replace(/^#\d+/, "")).sort());
          expect(names, `Blokkade: onvolledige tier ${tier}`).toEqual(picks[tier]);
          const band = tier === "S" ? "B" : "C";
          const measured = selected.filter({ hasText: tier === "S" ? "Renegade Qiyana" : "Trickshot Draven" });
          await expect(measured.getByText(`Sample ${band} · Editorial ${tier} · 19.2 review`)).toBeVisible();
          await expect(measured.getByTitle(`Data tier ${band}`)).toHaveText(band);
          await expect(measured.getByText(/Master\+ crawl/)).toBeVisible();
          await expect(selected.getByText("Editorial tier · no sample")).toHaveCount(names.length - 1);
        }
      }
    });
  });
}
