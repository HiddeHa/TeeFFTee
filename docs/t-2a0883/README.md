# Vijf spelersvragen · #t-2a0883

**3 van 5 direct gevonden; 5 van 5 hebben een zichtbaar antwoord na openen.** Twee zoekvragen lopen vast op beide schermen. Ook de patch in de sitekop wijkt af. Geen volledig akkoord voor vindbaarheid.

Getest: #t-2503a4 `993302d3b148367a3e2d491cebe85e7d35418bbb` (de vier gewijzigde bronbestanden tijdelijk toegepast op `c975a2e`, overige verschillen alleen PNG’s). Productiebuild `ZWG3Iw4c1jjs9T3B_CCsP`. **#t-321386 niet meegenomen**: de gidsenbranch stond bij controle nog op `c975a2e`.

Playwright Chromium, 360 × 800 met touch-emulatie en 1440 × 960. Vanaf [overzicht mobiel](overzicht-360.png) / [desktop](overzicht-1440.png) gezocht, niveau gekozen (Beginner, bij reroll Gevorderd), kaart geopend en tekst van Quick answer gecontroleerd. Het hele antwoord stond zonder scrollen in beeld, ook mobiel (onderrand maximaal 513 px). Geen horizontale documentoverloop bij de opnamen. Dit meet de interface, niet het begrip of de zoektijd van echte spelers.

| Vraag en zoektekst | Verwacht zichtbaar: actie en stopmoment | 360 px | 1440 px |
|---|---|---|---|
| Nu combineren? `Rod and Belt` | Tegen veel genezing Morellonomicon op een vroege aanvaller. Bij voldoende antiheal en winst Rod bewaren; heroverweeg bij 2-5 of eerder zwaar verlies. | [Direct goed](items-360.png) | [Direct goed](items-1440.png) |
| Ligt mijn opener vast? `AP or AD` | Speel een passende drager van het voltooide item. Scout op 3-2; wissel op 4-2 niet als je zwakker wordt. | [Direct goed](opener-360.png) | [Direct goed](opener-1440.png) |
| Betwiste reroll? `contested reroll` | Met een paar, twee rivalen en zware verliezen stoppen met drie sterren najagen. Koop direct speelbare upgrades. | [Geen resultaat](reroll-zoek-360.png) → [goed via Jax](reroll-360.png) | [Geen resultaat](reroll-zoek-1440.png) → [goed via Jax](reroll-1440.png) |
| Zwak op 4-2? `weak board 4-2` | Zonder nuttige extra unit rollen voor upgrades. Stop zodra de tank lang genoeg leeft voor een tweede spreuk. | [Geen resultaat](zwak-zoek-360.png) → [goed via losing 4-2](zwak-360.png) | [Geen resultaat](zwak-zoek-1440.png) → [goed via losing 4-2](zwak-1440.png) |
| Wanneer XP kopen? `levelen` | Level voor een direct inzetbare verdediger. Geen XP voor een lege plek; vergelijk eerst je paren bij een zwakke toevoeging. | [Direct goed, detail](level-360.png) | [Direct goed, detail](level-1440.png) |

Ook `betwiste reroll` en `zwak bord 4-2` leverden nul kaarten op. Frontend: voeg deze termen en hun Engelse varianten toe aan de zoekwoorden. De laatste twee vragen delen `roll-or-level`; de levelopnamen tonen de stap ‘Buy a slot’ na klikken in de inhoudsopgave.

## Nevencontroles op beide breedtes

- `/guides/ap-flex-fast-8-9` en `/guides/ad-flex-fast-8-9` eindigden met HTTP 200 op `/guides/opener-ap-or-ad#ap` respectievelijk `#ad`, met het bedoelde onderdeel in beeld.
- **Patchconflict:** sitekop 19.1 tegenover 19.2 op de vier geopende lessen en Meta. Alle acht kaarten in Archive vermelden 19.1c. Alle acht detailpagina’s gaven HTTP 200, ‘Historical patch 19.1c’ en ‘not the current patch’. Voorbeeld: [360](archief-360.png) · [1440](archief-1440.png). Dit toetst de waarschuwing, niet de nog lopende inhoudsaanpassing.
- Itemgids noemt recepten expliciet geen winstpercentages en scheidt meting en oordeel: [360](bron-360.png) · [1440](bron-1440.png). In deze lokale build zonder compsteekproef voor 19.2 vermeldde Meta ‘No comp sample for this patch’ en 25 keer ‘Editorial tier · no sample’: [360](meta-360.png) · [1440](meta-1440.png). Geen uitspraak over live matchinstroom.
- `npm run build -- --webpack` inclusief `check:content` geslaagd; `npm run typecheck` geslaagd; `npm run test:unit`: 114 geslaagd, 7 overgeslagen, 0 mislukt. Eerste browserpoging liep vast op wachten op netwerkstilte; volledige herhaling met wachten op route en zichtbare inhoud geslaagd.
