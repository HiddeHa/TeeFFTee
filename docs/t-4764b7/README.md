# Basisgidsen: kies je eerste carry en weet wanneer je moet wisselen

**Resultaat:** Zeven basislessen koppelen een spelbeslissing aan een oefening en voorbeelden uit Set 19.

**Taak-ID:** #t-54a58f (bewijs: #t-4764b7)  
**Bronbranch:** `tfft/gidsen/bericht-van-ceo-20261230-1024-6ca` → `master` (al samengevoegd in `e5aa804`)  
**Geteste commit:** `98ee522a308635930dd0682c3b53b372cfcfcff0`

## Werkverslag

- De lessen behandelen items, AP of AD, rerollen, rollen of levelen, inkomen, positionering en tierlijsten. Het overzicht verwijst naar de patch per gids, zodat één patchlabel niet alle adviezen actueel laat lijken.
- AP en AD staan naast elkaar in één opener. Eén component legt je keuze niet vast: kijk bij 3-2 naar upgrades en tegenstanders en vergelijk bij 4-2 je huidige bord met de beoogde wissel. De oude flexlinks verwijzen naar `#ap` en `#ad`, zodat bestaande links bruikbaar blijven.
- Op de broncommit: geïsoleerde Next-productiebuild met `--webpack` geslaagd; `node --import tsx --test tests/guide-lessons.test.ts` → 2/2 geslaagd (lesstructuur, Set 19-verwijzingen en redirects).
- Playwright Chromium, beide schermen: HTTP 200, juiste titel en openingsadvies, AP-, AD- en oefensectie zichtbaar in de pagina, geen horizontale documentoverloop of ongehanteerde paginafouten. De gids vermeldt patch 19.2 en reviewdatum 30 december 2026.
- Afzonderlijk op de bewijsbranch vanaf `090962c`: `npm run typecheck` geslaagd; `npm run test:unit` → 114 geslaagd, 0 mislukt, 7 databaseafhankelijke tests overgeslagen.
- Beperkingen: één gids, mobiel geëmuleerd. Freebuff meldde ontbrekende lokale configuratie op de server; inloggen niet getest. De afbeeldingen staan op `tfft/tests/krijgt-taak-4764b7-20261230-1111-45d`, niet op de oorspronkelijke bronbranch. Plak bij overname in een PR beide lokale PNG’s rechtstreeks in de beschrijving.

## Bewijs

**Route:** `/guides/opener-ap-or-ad` · build `PuSJ2qVuUPoyFhZIvN-sP`

**Desktop · 1440 × 960**

![Desktop: keuzemomenten voor de eerste carry](desktop.png)

**Mobiel · 390 × 844**

![Mobiel: hetzelfde openingsadvies en de keuzemomenten](mobiel.png)
