# Matchinstroom 30 december 2026 (UTC)

Docker `teefftee-crawler-1`; werkmap `bfee989`, containercommit onbekend. Twee metingen via `npm run crawl -- stats`:

| UTC (start) | Matches 19.1 | Wachtend | Actief | Klaar | Mislukt | Oudste wachtende (min) |
|---|---:|---:|---:|---:|---:|---:|
| 09:30:20 | 60 | 3147 | 0 | 60 | 0 | 5708 |
| 09:33:34 | 60 | 3147 | 0 | 60 | 0 | 5712 |

Delta 0. Alleen-lezen nacontrole: 60 unieke match-ID’s, nieuwste speelstart 26 december 09:59:00, laatste opslag 27 december 08:20:27. Geen nieuwe opslag zichtbaar.

Laatste 100 crawlerlogregels: 15 meldingen van geweigerde authenticatie (401), laatst 05:00:02, geen 429. Tijdens de meting geen nieuwe foutmelding. Actueel Riot-budget en huidige authenticatiestatus niet zichtbaar; controleer de sleutelbeheerprocedure vóór hervatting.

## Nameting 19.2 — werkmap `63db7f2`

Beide keren meldde Docker voor crawler en ladder `Up 2 hours`. Per meetmoment één SELECT via de crawler; UTC volgens de database. De wachtrij is patchoverstijgend. Aggregaten zijn aantallen rijen voor 19.2.

| UTC | Matches 19.1 | Matches 19.2 | Wachtend | Actief | Klaar | Mislukt | comp_stats | comp_augment_stats |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 14:16:07 | 80 | 0 | 4189 | 0 | 80 | 0 | 0 | 0 |
| 14:18:01 | 80 | 0 | 4189 | 0 | 80 | 0 | 0 | 0 |

Alle delta’s nul. Sinds 09:33:34 wel 20 extra matches, uitsluitend 19.1. Laatste opslag 30 december 12:43:42; nieuwste speelstart nog steeds 26 december 09:59:00. Ook `patches` bevatte beide keren geen rij voor 19.2. Dit korte venster bewijst geen structurele stilstand of actuele authenticatiefout.
