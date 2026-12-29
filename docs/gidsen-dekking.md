# Welke gids helpt bij welke beslissing?

Onderzoeksrapport · 29 december 2026 · Set 19, ranked · referentie 19.2 met de wijziging van 18 december (19.2b).

**Herstel eerst de item- en openerkeuzes. Maak als eerste nieuwe gids een reroll-keuzehulp.** Voor items en het forceren van een comp vonden we concrete vragen. Voor reroll zien we vooral een gat in ons aanbod, geen bewezen grote lezersvraag. Zet geen nieuwe tierlijst boven die keuzes.

## Wat spelers zelf vragen

Handmatige momentopname op 29 december 2026. Tel één expliciete strategievraag per titel, zonder vastgezette of apart uitgelichte berichten. Geen reacties, views of dubbele vermeldingen meegeteld. Vertalingen hieronder zijn parafrases. De lijstlinks verschuiven; tijden zoals getoond, geen exacte postdatum afgeleid uit alleen een kloktijd. Patch per speler onbekend.

- [FM Korea TFT](https://www.fmkorea.com/tft), eerste 20 gewone titels (03:52 terug tot 23:08): 02:08 `AP인데 모렐말고 레드 쓰는 이유?` — waarom Red Buff in plaats van Morello bij AP? 00:30 `블라디 덱 대깨 가능한가요??` — kan ik Vladimir altijd forceren? Dus 2/20 directe keuzes. Daarnaast om 00:20 de vraag of Vladimir versterkt is en om 23:46 waar patchnotes staan: 2/20 informatievragen, geen bewijs voor een Vladimir-gids. De uitgelichte klacht over herstellen na een verliesreeks valt buiten de telling.
- [Inven TFT](https://www.inven.co.kr/board/tft/5473), eerste 20 titels (#42580 t/m #42559, 8–29 december, dus ook vóór 19.2): 0/20 strategische keuzes. [#42560, 8 december](https://www.inven.co.kr/board/tft/5473/42560) vraagt hoeveel potjes nog nodig zijn voor pasmissies; verwijs naar voortgang, niet naar ranked. Veel groepswerving, dus geen bevestiging of weerlegging van FM Korea.

Beide fora zijn Koreaans, niet representatief voor Nederland of een bepaald niveau. Geen leesbare vragen uit Reddit. Geen onderwerp heeft bevestiging uit twee communities. De twee vraagtypen hieronder zijn hypothesen voor gebruikstests, geen percentages van onze bezoekers.

## Externe vergelijking

Peildatum 29 december 2026. [Riot 19.2](https://teamfighttactics.leagueoflegends.com/en-us/news/game-updates/teamfight-tactics-patch-19-2/) (15 december, aanvulling 18 december) verzwakt Jax en Annie opnieuw in de context van 2-cost reroll. Ook veranderden onder meer Aurora’s sprong (10 naar 4 vakjes) en Nashor’s Tooth (10 naar 15% aanvalssnelheid). Hercontroleer dus positionering en itemvoorbeelden, niet alleen de compnamen. Riot beschrijft regels, geen slagingskans.

| Bron | Waarneming en steekproef | Betekenis voor een gids |
|---|---|---|
| [TFT Academy](https://tftacademy.com/) | 19.2b, 4 uitgelichte keuzes: Renegade en Draven/Kai’Sa S, JAXDD en Kayle A. Drie rerolls, één Fast 8; redactioneel. | Toon prijs én speelstijl; splits 2- en 3-cost beslissingen. Geen verdeling van de hele meta. |
| [MetaTFT](https://www.metatft.com/comps) | Alleen paginatitel leesbaar; patch, populatie en voorbeelden onbekend. | Geen stem toegekend; itemalternatieven hier niet onafhankelijk bevestigd. |
| [tactics.tools](https://tactics.tools/team-compositions/latest/top) | Ranked Master+, laatste twee dagen, Jax 4,33 en 52,1% top 4 (n onbekend), Qiyana 2.799/4.628 top 4. Titel noemt Set 15; geen expliciet b-filter. | Vergelijk herkenbare kernen, niet alleen labels; toon n waar bekend. |
| [tft.build](https://tft.build/comps/) | 19.2, 16–29 december, 15.396 Diamond+ games KR/EUW/NA. Bodyguard Jax S, Draven A. | Venster omvat dagen vóór de nerf. Geen garantie voor huidige sterkte. |
| [EmblemComp](https://emblemcomp.gg/tier-list) | 19.2 ranked, Jax en Draven S; n, regio en rang onbekend. | Draven wijkt af van tft.build. Geef aan wanneer je afwijkt van een tier. |
| [TeeFFTee](meta-audit.md) | 25 compkaarten, 19.1 fallback; geen actuele gemeten stats in de werkmap. | Scheid kaart, historische meting en live advies. |

Laatste drie externe vergelijkingen via de [meta-audit van 18:48 UTC](meta-audit.md), niet opnieuw geteld. JAXDD A tegenover Bodyguard Jax S is geen harde tegenspraak zonder identieke kern en tijdvak. Neem geen gemiddelde van letters en plaatsingen. Gebruik Jax om te leren stoppen, niet als gegarandeerde S-comp.

## Toets aan eigen data

`src/content/guides-191c.ts`, historische crawl van 15 december 2026, EUW + KR: 6.263 matches, 50.037 spelerseindstanden. De aparte Master+ compmeting (15:39, 43.240 borden) geeft Juggernaut Pyke 5.806 keer, 52,6% top 4, tegenover Gu Feng Fast 9 925 keer, 57,1%. Het vaker gemeten bord eindigt hier minder vaak top 4. Dat rechtvaardigt noch vaker levelen noch meer artikelen over Pyke: succesvolle spelers halen makkelijker 9. Eindstanden tonen geen gemiste rollen of beslismoment. Itemmeting 15:51: 50.381 borden uit 6.306 matches, andere noemer; aanwezigheid bewijst niet dat vroeg combineren beter was. Alles 19.1, niet uitsluitend 19.1c. Geen actuele export of afzonderlijke rerolltrajecten beschikbaar.

`src/lib/analytics.ts` en `src/components/tracked-link.tsx` ondersteunen optionele Umami-kliks met plaatsing. Geen gebruiksexport of meetresultaten voor geslaagde gidsvragen gevonden. Onbekend is niet nul. Vraag per slug over dezelfde 14 dagen bezoeken, instappagina en doorklik naar comp op; splits mobiel/desktop en toets begrip apart met de proef onderaan.

## Werkvolgorde en ontbrekende beslissingen

Vraag = aantal directe titels hierboven, niet compvolume. Besliswaarde hoog bij direct besteden of vastleggen van middelen, middel bij diagnose. Houdbaarheid betreft het principe, niet de voorbeelden. Bij gelijke vraag eerst breed toepasbare keuzes die nog geen eigen gids hebben.

| Volgorde | Niveau en moment | Vraag | Besliswaarde / houdbaarheid | Opdracht |
|---|---|---:|---|---|
| 1 | Beginner, fase 2–3 | 1 | hoog / hoog | Herstel itemgids: zelfde functie, andere drager en componentkosten. Wanneer wachten? |
| 2 | Beginner, opener tot 3-2 | 1 | hoog / hoog | Herstel opener: welke items, upgrades en concurrenten maken forceren onverstandig? |
| 3 | Gevorderd, fase 3–4 | 0 | hoog / hoog | Nieuw P0: reroll of doorspelen, inclusief slow roll, winkellevel en stopregel. |
| 4 | Beginner, eerste rondes | 0 | hoog / hoog | Nieuw P1: sterkste bord, tank versus carry, wanneer een upgrade boven een extra trait gaat. |
| 5 | Gevorderd, augmentkeuze | 0 | hoog / middel | Nieuw P1: gevechtskracht of economie bij dezelfde HP maar verschillende bordsterkte. |
| 6 | Ervaren, laatste vier | 0 | middel / hoog | Nieuw P2: scout mogelijke tegenstanders, verplaats twee units en controleer na het gevecht. |
| 7 | Alle niveaus, vóór queue | 0 | middel / laag | P2: link Riot met datum en concrete wijzigingen; de twee informatievragen rechtvaardigen geen extra compgids. |

## Besluit per bestaande gids

Volledige inventaris van de 8 + 8 hoofdrecords. B = beginner, G = gevorderd, E = ervaren. Behouden betreft de les, niet automatische goedkeuring van oude patchclaims. Bewaar bij samenvoegen de oude ingang naar de juiste sectie.

| Slug | Niveau / moment | Besluit en afbakening |
|---|---|---|
| `reading-a-tier-list` | B vooraf | Herschrijven: Jax als voorbeeld van afwijkende vensters. |
| `roll-or-level` | B fase 3–4 | Herschrijven: splits stabiliseren, rerollen en XP kopen. |
| `gold-income` | B fase 2 | Herschrijven: rente tegenover een directe upgrade. |
| `positioning-basics` | B voor gevecht | Herschrijven: veilige carry en tegenvoorbeeld bij korte sprong. |
| `item-economy` | B fase 2 | Herschrijven: alternatief, tijdelijke drager en kosten van wachten. |
| `ap-flex-fast-8-9` | G fase 3–5 | Samenvoegen met opener als AP-route met eigen itemwissels. |
| `ad-flex-fast-8-9` | G fase 3–5 | Samenvoegen met opener als AD-route, inclusief mislukte overgang. |
| `opener-ap-or-ad` | B fase 2 | Herschrijven: voeg ook een route zonder vroege keuze toe. |
| `fast-9-when-to-go` | E fase 5 | Behouden: alleen na stabilisatie; dateer Gu Feng. |
| `econ-streaks-19-1c` | G fase 2–3 | Samenvoegen met gold-income: wanneer een reeks opgeven. |
| `roll-or-hold-at-8` | G fase 4 | Behouden: concrete stopvoorwaarde bij level 8. |
| `item-slam-priority` | G fase 2–3 | Samenvoegen met item-economy; geen universele rangorde uit aanwezigheid. |
| `comps-at-8-19-1c` | G vooraf | Archiveren: historische tabel met originele noemer, niet in actuele routes. |
| `how-to-play-choreographer-ahri` | G fase 3–5 | Herschrijven: controleer AP-uitweg en positionering. |
| `how-to-play-juggernaut-vayne-pyke` | G fase 3–5 | Herschrijven: benoem wat niet overdraagbaar is bij AD-wissel. |
| `fast-8-9-mistakes` | E na afloop | Samenvoegen met roll-or-hold-at-8 als terugblik op een mislukte rolbeurt. |

## Onderbouwing en grenzen

Geteld in `src/content/comps-set-19.ts` en `comps-set-19-new.ts` (patchveld 19.1), tegenover `src/content/guides.ts` en `guides-191c.ts` (19.1c). Tel per uniek hoofdrecord, op playstyle, niet op naam: Pentakill Reroll staat bijvoorbeeld als Fast 8 geregistreerd. Controleer die classificatie vóór publicatie. Een eigen gids betekent één volledige comp als onderwerp, niet een vermelding, vergelijking of compdetailpagina.

| Speelstijl | Comps | Eigen gids | Eerste inhoudelijke proef |
|---|---:|---:|---|
| Reroll | 9 | 0 | Juggernaut Ashe of Bodyguard Jax: doorrollen of stoppen? |
| Slow roll | 2 | 0 | Hyperpop tegenover Prodigy Malzahar: welke upgrades zijn het wachten waard? |
| Fast 8 | 9 | 2 | Ahri en Vayne/Pyke behouden, alternatieven per item controleren |
| Fast 9 | 5 | 0 | Gu Feng als uitgewerkt voorbeeld bij de bestaande Fast 9-keuzehulp |

11 van 25 compdefinities zijn reroll of slow roll. Geen van de 16 gidsen behandelt die beslissing als hoofdonderwerp. `roll-or-level` noemt reroll juist als uitzondering. Dit is **dekking, niet speelpercentage**. De kandidaten zijn voorbeelden uit de catalogus, geen live tieradvies. Externe signalen hierboven vullen deze telling aan, maar meten geen lokale vraag.

## Eerst repareren

- `gold-income`, `positioning-basics` en `item-economy` verwijzen in `compSlugs` elk naar vier Set 18-comps ondanks het label 19.1c. Controleer ook `reading-a-tier-list` en `roll-or-level`. Vervang per les door een passende actieve comp of markeer als historisch. Test de uiteindelijke bestemming, niet alleen of de slug bestaat.
- De Ahri- en Vayne/Pyke-gidsen noemen beide Kayle en Aurora als uitweg. `guides-191c.ts:1030,1190` adviseert daarbij zowel AP- als AD-items te behouden. Splits per voltooid item: wie draagt het nu, wie na de wissel, wat kan niet mee? Controleer dit aan de hand van de daadwerkelijke builds. Gebruik pickrate niet als bewijs dat een tegenstander in deze lobby dezelfde carry koopt.
- Behoud bij `comps-at-8-19-1c` de originele patch en steekproef. Na een patch niet alleen het label wijzigen. Controleer per kandidaat de carry, kernunits en patch tegen Riot en twee onafhankelijke compbronnen en leg de peildatum en afwijkingen vast.

## Voorstel voor het nieuwe overzicht

Vervang de categorie als eerste keuze door de spelvraag. Houd categorieën als tweede ingang en behoud alle bestaande URL’s. P0: zet itemkeuze, opener en reroll bovenaan met direct antwoord en stopregel. P1: filter op fase en niveau. P2: historische tabellen apart onder ‘Vorige patches’. Hieronder staan de huidige ingangen; gebruik na samenvoeging sectielinks in plaats van dubbele kaarten.

| Vraag | Direct antwoord | Verdieping |
|---|---|---|
| Wat speel ik met mijn start? | `opener-ap-or-ad` | `ap-flex-fast-8-9`, `ad-flex-fast-8-9` |
| Maak ik nu een item? | `item-slam-priority` | `item-economy` |
| Spaar ik voor rente? | `gold-income` | `econ-streaks-19-1c` |
| Rol ik voor drie sterren? | Nieuwe keuzehulp | Ashe/Jax en Hyperpop als contrasterende voorbeelden |
| Rol ik op 8 of ga ik naar 9? | `roll-or-hold-at-8` | `roll-or-level`, `fast-9-when-to-go` |
| Welk bord kan ik spelen? | Actuele compkaarten met patchdatum | `how-to-play-choreographer-ahri`, `how-to-play-juggernaut-vayne-pyke` |
| Waarom verlies ik? | `positioning-basics` | `fast-8-9-mistakes`, `reading-a-tier-list` |

**Nieuwe reroll-gids:** laat twee spelers met dezelfde opener verschillende keuzes maken. A heeft veel kopieën, bruikbare items en wint rondes: toon het passende winkellevel, wat te kopen en wanneer te stoppen na de upgrade. B heeft weinig kopieën, twee concurrenten en verliest ruim: toon een directe bordverbetering, tijdelijke itemhouder en uitweg zonder drie sterren. Onderbouw level en kansen per unitprijs met de gecontroleerde patch. Geen universele goudgrens.

## Hoe bepalen we wat echt nuttig is?

1. Laat beginners en ervaren spelers op het huidige overzicht en een prototype dezelfde drie situaties oplossen: betwiste reroll, twee losse componenten, zwak bord op 4-2. Wissel de volgorde tussen deelnemers. Noteer eerste keuze, tijd tot antwoord en of de speler een actie én stopvoorwaarde kan noemen. Vraag welke informatie ontbrak.
2. Vergelijk per situatie, niet alleen op klikken. Streef op 360 en 1440 px naar een bruikbaar antwoord binnen 30 seconden zonder coaching te openen. Controleer ook de terugweg van gids naar comp. Rapporteer aantallen per groep; een kleine proef is geen bewijs van algemene populariteit.
3. Kies pas daarna de volgende compgids. Combineer mislukte zoektaken met actuele speelvolumes en steekproef per variant. Geef voorrang aan veel gespeelde, slecht beantwoorde beslissingen; bij ontbrekende data blijft de volgorde voorlopig.
