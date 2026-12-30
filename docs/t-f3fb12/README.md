# Hertoets gidsen · #t-f3fb12

**360 × 800: 5/5 direct, plus 2/2 Nederlandse varianten. 1440 × 960: 5/5 direct, plus 2/2 Nederlandse varianten.** Voorheen 3/5 op beide schermen (#t-2a0883). Alle 14 zoekacties leverden met het gekozen niveau precies één kaart op, zonder herformulering. Na openen stond het hele blok Quick answer zonder scrollen in beeld (onderrand maximaal 513 px mobiel en 431 px desktop).

Playwright Chromium, mobiel met touch-emulatie. Per poging `/guides` opnieuw geladen, letterlijk gezocht, niveau gekozen, kaarttitel en doelroute gecontroleerd en kaart aangeklikt. Getest op `3568c3b` met tijdelijk de gidsbestanden en zoektests van `36de929` (#t-d9414c, direct bovenop `993302d` van #t-2503a4). Lokale productiebuild `rNstw0jOTmBiq2jpe4e1G` met webpack. Geen frontendcode overgenomen in dit verslag.

| Zoektekst | Niveau | Enige kaart op beide schermen | Zichtbaar advies, samengevat | 360 | 1440 |
|---|---|---|---|---|---|
| `Rod and Belt` | Beginner | Make an item now or wait? | Tegen veel genezing Morellonomicon maken. Bij voldoende antiheal en winst Rod bewaren; heroverweeg op 2-5 of bij eerder zwaar verlies. | Goed | Goed |
| `AP or AD` | Beginner | Choose a caster, an attacker or neither | Kies een drager voor het voltooide item. Kijk op 3-2 naar upgrades en rivalen; wissel op 4-2 niet als dat je verzwakt. | Goed | Goed |
| `contested reroll` / `betwiste reroll` | Gevorderd | Chase three stars or move on? | Met een paar, twee rivalen en zware verliezen: stop de jacht op drie sterren en koop speelbare upgrades. | [EN](reroll-en-360.png) · [NL](reroll-nl-360.png) · [antwoord](reroll-antwoord-360.png) | [EN](reroll-en-1440.png) · [NL](reroll-nl-1440.png) · [antwoord](reroll-antwoord-1440.png) |
| `weak board 4-2` / `zwak bord 4-2` | Beginner | Refresh the shop or buy XP? | Bij een lege extra plek rollen voor upgrades. Stop zodra de tank lang genoeg leeft voor een tweede spreuk. | [EN](bord-en-360.png) · [NL](bord-nl-360.png) · [antwoord](bord-antwoord-360.png) | [EN](bord-en-1440.png) · [NL](bord-nl-1440.png) · [antwoord](bord-antwoord-1440.png) |
| `levelen` | Beginner | Refresh the shop or buy XP? | Koop het level voor een direct inzetbare verdediger, niet voor een lege plek. Ook ‘Buy a slot’ geopend: vergelijk eerst paren bij een zwakke toevoeging. | Goed | Goed |

**Afwijkingen:** de sitekop vermeldt nog 19.1 tegenover 19.2 op de kaarten. De lokale server meldde ontbrekende Freebuff-inlogconfiguratie; zoeken en lezen werkten zonder login. Geen horizontale overloop op de geopende lessen. De Nederlandse zoektermen leiden naar Engelstalige lessen.

Build en typecheck geslaagd met de herstelcode; 121 unit-tests geslaagd, 7 overgeslagen, 0 mislukt (inclusief zeven zoektests).