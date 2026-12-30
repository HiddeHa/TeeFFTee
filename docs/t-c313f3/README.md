# Spelersvragen · #t-c313f3

**Voeg #t-45cebf eerst samen.** Getest met de wijzigingen in `src` en `tests` uit `ecca71c` tijdelijk op `92849cc`. De nieuwe Playwright-test verwacht dat herontwerp. Herhalen: `npm run test:e2e -- guides.spec.ts`. Chromium, productiebuild zonder database, 360 × 800 met touch en 1440 × 960. Beide schermen draaien binnen het desktopproject met eigen viewportinstellingen.

**18/18 geslaagd.** Op beide schermen stond de juiste kaart bovenaan en na één klik het volledige snelle antwoord in beeld, zonder horizontale overloop op de leespagina. Niveau Beginner, behalve reroll (Gevorderd).

| Vraag | Invoer | Zichtbaar antwoord (samengevat) |
|---|---|---|
| Wat maak ik tegen genezing? | Rod and Belt | Morellonomicon op een vroege treffer. |
| Moet ik op 4-2 van carry wisselen? | AP or AD | Niet als de vervanger je verzwakt. |
| Nog rollen met een paar, twee rivalen en zware verliezen? | betwiste reroll | Stop de jacht op drie sterren en koop inzetbare upgrades. |
| Wanneer stop ik met rollen op een zwak bord? | zwak bord 4-2 | Zodra de tank een tweede spreuk van de carry mogelijk maakt. |
| Wanneer koop ik XP? | levelen | Als ik direct een extra verdediger kan inzetten om de carry te beschermen. |
| Welke tierlijst geloof ik? | tierlijst | Vergelijk units, datums en rangen. Ontbrekende data zijn onbekend, niet nul. |

Beide oude AP/AD-links openen de juiste sectie. De oude Fast 9-kaart vermeldt 19.1c; de waarschuwing en teruglink werken. Actuele kaarten en lessen tonen 19.2. De rerollles benoemt 19.1 als bron voor winkelkansen.

**Afwijkingen:** de sitekop noemt nog 19.1. `AP or AD` geeft ook de tankles als tweede resultaat; de andere vijf zoekopdrachten leveren één kaart op. De lokale Freebuff-configuratie ontbreekt, maar blokkeert lezen niet. De controle op ontbrekende statistieken betreft de zichtbare uitleg, niet een live datastoring.

| Screenshot | Mobiel | Desktop |
|---|---|---|
| AP/AD-resultaten | [360](search-360.png) | [1440](search-1440.png) |
| Reroll | [360](reroll-360.png) | [1440](reroll-1440.png) |
| Ontbrekende steekproef | [360](missing-360.png) | [1440](missing-1440.png) |
| Archief | [360](archive-360.png) | [1440](archive-1440.png) |

Typecheck en contentcheck groen met en zonder herontwerp. Unit-tests: 123 geslaagd met herontwerp, 114 op de eigen branch. Beide keren 0 mislukt en 7 MCP-tests overgeslagen zonder database.