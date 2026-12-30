# Hertoets master #t-8c46c8

**Advies: NO-GO voor productie.** Master groen op typecheck, contentcheck, build en unit-tests, maar de gidsentest (`e2e/guides.spec.ts`) faalt omdat de frontendmerge van #t-45cebf ontbreekt.

## Versie

- Getest: `63db7f2` (basis van deze branch). Actuele master `16f04bb` verschilt alleen in `docs/matchinstroom-2026-12-30.md` (+11 regels, docs), dus code-identiek.
- `origin/master` staat nog op `63db7f2`.

## Resultaten

| Check | Uitkomst |
| --- | --- |
| `npm run typecheck` | groen |
| `npm run check:content` | groen — 35 comps, Set 19 consistent (94 units, 47 traits), 42 esports-events |
| `npm run build` | groen — 66 statische pagina's |
| `npm run test:unit` | 123 tests: 116 geslaagd, 0 mislukt, 7 overgeslagen |
| `npx playwright test e2e/guides.spec.ts --project=desktop` | **rood** — 2× timeout (360px en 1440px, "Rod and Belt"), `waiting for getByRole('searchbox')` |

## Overgeslagen tests (7)

Alle MCP-tests die een database nodig hebben, overgeslagen met reden `DATABASE_URL is not set; DB-backed MCP tests skipped`: `how_to_use`, `list_comps`, `get_comp`, `unit_stats`, `item_stats`, `trait_stats`, `unknown names and bad input give clean errors, not invented data`. De MCP-tests zonder database (initialize, tools/list, HTTP-endpoint, foutpaden) slagen.

## Ontbrekende frontendmerge

De tests-branch #t-c313f3 (`cef1a30`) voegde `e2e/guides.spec.ts` toe en meldt in `docs/t-c313f3/README.md` zelf: "Voeg #t-45cebf eerst samen." Die merge is nooit gebeurd.

- `e2e/guides.spec.ts` zoekt `searchbox`, `combobox "Level"`, `role=status` met "of N guides" en de `Quick answer · Advice`-sectie; die komen alleen uit `src/app/guides/guide-finder.tsx` van `ecca71c` (#t-45cebf).
- Op master is er geen `guide-finder.tsx`; `/guides` toont nog de oude categorielijst, dus de test wacht tot de timeout.
- `git merge-tree master ecca71c` geeft **conflicten** in `src/app/guides/page.tsx` en `src/app/guides/[slug]/page.tsx`; de merge vraagt handwerk, niet alleen "merge en klaar".
- Ook niet gemerged: `tfft/frontend/krijgt-taak-d9414c-20261230-1204-334` (`36de929`, `filterGuides` + `tests/guide-search.test.ts`). Zonder die commit bestaat `tests/guide-search.test.ts` niet in master en is er geen unitdekking voor het zoeken.

## Advies

Niet vrijgeven tot #t-45cebf (en bij voorkeur #t-d9414c) op master is gemerged, de conflicten in de twee gidsbestanden zijn opgelost en `e2e/guides.spec.ts` op de nieuwe master groen is. Daarna deze hertoets herhalen; de DB-tests blijven zonder `DATABASE_URL` overgeslagen en zijn hier niet bewezen.
