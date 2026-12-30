# Meetvenster van health en stats

`/api/health` en `/meta/stats` gebruiken `site.setNumber` en `META_STATS_PATCH` uit `src/lib/data.ts`, net als de standaardlijst. Dit is het major.minor-venster van de crawler (19.2 inclusief 19.2b). `latestPatch` betekent de gevraagde patch, niet de nieuwste gevulde databaserij.

- `matches`, `boards` en `lastCrawlAt`: alle bewaarde matches, deelnemers en laatste opslag binnen die set en patch. De statspagina toont bij het corpus specifiek Master+-borden.
- `matchesInWindow`: daarvan alleen matches gespeeld in de laatste `windowHours` tot nu, niet recent opgehaalde oude games. Standaard 72 uur; stel `CRAWL_DISCOVERY_WINDOW_HOURS` bij afwijkingen gelijk in op site en crawler. Retentie kan korter zijn.
- `statRows`, `classifiedGames` en `statsComputedAt`: gepubliceerde comps, Master+, alle regio’s, laatste aggregatie van de bewaarde patchdata. Dit is geen rollende 72-uursaggregatie.

Controleer `/api/health?maxAgeMinutes=120` en `/meta/stats`. Bij uitsluitend 19.1-data en actieve 19.2: HTTP 503 `empty`, 0 matches en classificaties, `classifiedScope`, opslag- en rekentijd null. De tabel toont geen 19.1-meting. Bij een bestaande maar te oude meting geeft de leeftijdscontrole 503 `stale`; een onbereikbare database geeft `down`.
