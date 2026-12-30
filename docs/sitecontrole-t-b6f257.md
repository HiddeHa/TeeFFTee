# PR-verslag #t-b6f257 — site versus brondata

**Resultaat:** localhost toont redactionele tiers voor 19.2; de nieuwste gemeten steekproef is ouder dan 73 uur en hoort bij 19.1.

**Versie:** werkmap `97e33d7`; SHA van de al draaiende server op `http://localhost:3147` onbekend. Geen productiecontrole.

## Werkverslag

Playwright Chromium zonder mocks, 30 december 2026, 09:32:28–09:33:44 UTC. Desktop 1440×960 en mobiel 360×800, standaardfilters, alle stijlen en tiers. Per pagina HTTP-status, zichtbare tekst, console en documentbreedte gecontroleerd. Alleen de directe proef op 19.2-notities gaf een HTTP-/consolefout; geen ongehanteerde paginafouten.

`/api/health?maxAgeMinutes=120` gaf om 09:32:28 UTC **503 stale**: 60 matches, geen in de laatste 72 uur, 463 geclassificeerde borden op 19.1 Master+. Laatste opslag 27 december 08:20:27 UTC, aggregatie 08:20:29 UTC. De telling is geen steekproef per comp.

| Route | HTTP | Beoordeling en bewijs |
| --- | --- | --- |
| `/` | 307 → 200 | Redactioneel via `/meta`, conform `next.config.ts`; geen zelfstandige homepage. |
| `/meta` | 200 | Redactioneel, ‘No comp sample for this patch’ (19.2). S 5, A 13, B 4, C 3. Review 29 december; archief 19.1 van 26 december. Header en patchlink noemen 19.1. |
| `/meta/stats` | 200 | Redactioneel, geen Master+ sample voor 19.2. 26 in plaats van 25 comps (A 14); het bord selecteert alleen comps met `metaBriefs`. |
| `/meta/bodyguard-jax` | 200 | Redactioneel S, op het bord ‘19.2 review’, detail ‘No sample yet · patch 19.1’. Mobiel 10 px te breed. |
| `/meta/hyperpop-reroll` | 200 | Redactioneel S · 19.1, detail eveneens ‘No sample yet · patch 19.1’. Mobiel 6 px te breed. |
| `/leaderboards` | 200 | Verouderde gedeeltelijke EU-snapshot van 26 december 10:43 UTC. 348/1.000 namen beschikbaar. Pagina meldt Riot 401 en toont ontwikkelinstructies aan bezoekers. |
| `/patch/19.1` | 200 | Verouderde redactie van de openingspatch (1 december). ‘No comparison yet’ past bij ontbrekende tweede patch; ‘no Set 19 ranked boards yet’ botst met de 463 borden. |
| `/patch/19.2` | 404 | Onbevestigd: geen notities op dit pad, generieke comp-foutpagina. Geen kapotte link vanaf meta: die verwijst naar 19.1. |

**Open:** de notitie bij #t-e3c2e3 bevat geen compnamen, n of top-4. Health geeft alleen totalen. Jax en Hyperpop zijn eigen controlevoorbeelden, niet bevestigde backendvoorbeelden. Voor beide staan n, top-4 en berekendatum op ‘—’, niet nul. `listComps()` vraagt standaard 19.2, Master+, alle regio's; `getComp` gebruikt dezelfde standaard, maar het detail toont bij ontbrekende stats de cataloguspatch. De UI biedt geen overeenkomstige 19.1-selectie. Vraag de twee bronrijen met filters en UTC op en herhaal bij gelijk patchbereik vóór vrijgave.

## Bewijs

- `npm run typecheck` geslaagd; `npm run test:unit` 112 geslaagd, 7 overgeslagen, 0 mislukt.
- Lokale Playwright-opnamen in deze werkmap, buiten Git: `test-results/t-b6f257-meta-1440.png` en `test-results/t-b6f257-meta-360.png`. De overige paren hebben in plaats van `meta` de naam `root`, `meta-stats`, `meta-bodyguard-jax`, `meta-hyperpop-reroll`, `leaderboards`, `patch-19.1` of `patch-19.2`. Voeg de PNG's bij de PR vóór opruimen van de werkmap.
