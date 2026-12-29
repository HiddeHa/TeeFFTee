# Welke gids helpt bij welke beslissing?

Advies voor Gidsen en Frontend, op basis van de Set 19-catalogus. **Maak eerst een reroll-keuzehulp en herstel de oude voorbeelden.** Een derde Fast 8-gids lost het grootste gat niet op.

## Onderbouwing en grenzen

Geteld in `src/content/comps-set-19.ts` en `comps-set-19-new.ts` (patchveld 19.1), tegenover `src/content/guides.ts` en `guides-191c.ts` (19.1c). Tel per uniek hoofdrecord, op playstyle, niet op naam: Pentakill Reroll staat bijvoorbeeld als Fast 8 geregistreerd. Controleer die classificatie vóór publicatie. Een eigen gids betekent één volledige comp als onderwerp, niet een vermelding, vergelijking of compdetailpagina.

| Speelstijl | Comps | Eigen gids | Eerste inhoudelijke proef |
|---|---:|---:|---|
| Reroll | 9 | 0 | Juggernaut Ashe of Bodyguard Jax: doorrollen of stoppen? |
| Slow roll | 2 | 0 | Hyperpop tegenover Prodigy Malzahar: welke upgrades zijn het wachten waard? |
| Fast 8 | 9 | 2 | Ahri en Vayne/Pyke behouden, alternatieven per item controleren |
| Fast 9 | 5 | 0 | Gu Feng als uitgewerkt voorbeeld bij de bestaande Fast 9-keuzehulp |

11 van 25 compdefinities zijn reroll of slow roll. Geen van de 16 gidsen behandelt die beslissing als hoofdonderwerp. `roll-or-level` noemt reroll juist als uitzondering. Dit is **dekking, niet speelpercentage**. De kandidaten zijn voorbeelden uit de catalogus, geen live tieradvies. Webzoekopdrachten leverden geen resultaten op; geen onafhankelijke broncontrole, actuele crawl of bezoekersmeting beschikbaar.

## Eerst repareren

- `gold-income`, `positioning-basics` en `item-economy` verwijzen in `compSlugs` elk naar vier Set 18-comps ondanks het label 19.1c. Controleer ook `reading-a-tier-list` en `roll-or-level`. Vervang per les door een passende actieve comp of markeer als historisch. Test de uiteindelijke bestemming, niet alleen of de slug bestaat.
- De Ahri- en Vayne/Pyke-gidsen noemen beide Kayle en Aurora als uitweg. `guides-191c.ts:1030,1190` adviseert daarbij zowel AP- als AD-items te behouden. Splits per voltooid item: wie draagt het nu, wie na de wissel, wat kan niet mee? Controleer dit aan de hand van de daadwerkelijke builds. Gebruik pickrate niet als bewijs dat een tegenstander in deze lobby dezelfde carry koopt.
- Behoud bij `comps-at-8-19-1c` de originele patch en steekproef. Na een patch niet alleen het label wijzigen. Controleer per kandidaat de carry, kernunits en patch tegen Riot en twee onafhankelijke compbronnen en leg de peildatum en afwijkingen vast.

## Voorstel voor het nieuwe overzicht

Vervang de categorie als eerste keuze door de spelvraag. Houd categorieën als tweede ingang en behoud alle bestaande URL’s. Onderstaande indeling geeft elk artikel één hoofdplek.

| Vraag | Direct antwoord | Verdieping |
|---|---|---|
| Wat speel ik met mijn start? | `opener-ap-or-ad` | `ap-flex-fast-8-9`, `ad-flex-fast-8-9` |
| Maak ik nu een item? | `item-slam-priority` | `item-economy` |
| Spaar ik voor rente? | `gold-income` | `econ-streaks-19-1c` |
| Rol ik voor drie sterren? | Nieuwe keuzehulp | Ashe/Jax en Hyperpop als contrasterende voorbeelden |
| Rol ik op 8 of ga ik naar 9? | `roll-or-hold-at-8` | `roll-or-level`, `fast-9-when-to-go` |
| Welk bord kan ik spelen? | `comps-at-8-19-1c` | `how-to-play-choreographer-ahri`, `how-to-play-juggernaut-vayne-pyke` |
| Waarom verlies ik? | `positioning-basics` | `fast-8-9-mistakes`, `reading-a-tier-list` |

**Nieuwe reroll-gids:** laat twee spelers met dezelfde opener verschillende keuzes maken. A heeft veel kopieën, bruikbare items en wint rondes: toon het passende winkellevel, wat te kopen en wanneer te stoppen na de upgrade. B heeft weinig kopieën, twee concurrenten en verliest ruim: toon een directe bordverbetering, tijdelijke itemhouder en uitweg zonder drie sterren. Onderbouw level en kansen per unitprijs met de gecontroleerde patch. Geen universele goudgrens.

## Hoe bepalen we wat echt nuttig is?

1. Laat beginners en ervaren spelers op het huidige overzicht en een prototype dezelfde drie situaties oplossen: betwiste reroll, twee losse componenten, zwak bord op 4-2. Wissel de volgorde tussen deelnemers. Noteer eerste keuze, tijd tot antwoord en of de speler een actie én stopvoorwaarde kan noemen. Vraag welke informatie ontbrak.
2. Vergelijk per situatie, niet alleen op klikken. Streef op 360 en 1440 px naar een bruikbaar antwoord binnen 30 seconden zonder coaching te openen. Controleer ook de terugweg van gids naar comp. Rapporteer aantallen per groep; een kleine proef is geen bewijs van algemene populariteit.
3. Kies pas daarna de volgende compgids. Combineer mislukte zoektaken met actuele speelvolumes en steekproef per variant. Geef voorrang aan veel gespeelde, slecht beantwoorde beslissingen; bij ontbrekende data blijft de volgorde voorlopig.
