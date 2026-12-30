# Crawler hervatten na Riot 401

30 december 2026: Docker-project `teefftee` gebruikt `compose.crawl.neon.yml`, niet de lokale Postgres- of batchvariant. `stats` leest Neon: 60 matches op 19.1, 3.147 wachtend, 0 actief, 0 mislukt. De laatste 200 logregels bevatten 16 regels met 401. Een draaiende container bewijst geen instroom.

## Hidde: vóór starten

1. Gebruik de oorspronkelijke projectmap met de goedgekeurde versie. Controleer dat `src/content/patches.ts` de bevestigde 19.2 voor set 19 met releasedatum bevat (taak t-b1a9cb). Die ontbreekt bij deze controle. De image bevat een kopie van deze data. Bij onleesbare Riot-versies is die nodig voor de patchtoewijzing. Forceer geen patch voor de hele wachtrij.
2. Vernieuw de sleutel in het Riot Developer Portal voor de juiste TFT-app. Vervang `RIOT_API_KEY` privé in de bestaande lokale Compose-configuratie (`.env`, niet in Git). Zet `RIOT_KEY_TYPE` op `development` bij een ontwikkelsleutel (24 uur), anders op `production` bij een productiesleutel. Laat `DATABASE_URL` intact. Gebruik een terminal zonder oude omgevingswaarden: die gaan bij Compose vóór het bestand. Deel geen sleutels, volledige configuratie of logs.
3. Voer onderstaande opdrachten apart uit. Stop bij fouten. `restart` hergebruikt de oude omgeving. Beide diensten delen de sleutel en draaien bij start Drizzle-migraties; start de ladder pas zodra de crawler voorbij de migraties is.

```cmd
docker compose -p teefftee -f compose.crawl.neon.yml config --quiet
docker compose -p teefftee -f compose.crawl.neon.yml build crawler
docker compose -p teefftee -f compose.crawl.neon.yml up -d --no-build --force-recreate crawler
docker logs --since 5m --tail 30 teefftee-crawler-1
docker compose -p teefftee -f compose.crawl.neon.yml up -d --no-build --force-recreate ladder
```

## Controle

```cmd
docker exec teefftee-crawler-1 node --import tsx worker/cli.ts stats
```

Herhaal na een volledige cyclus. Controleer lokaal op nieuwe 401/403, 429 en migratiefouten. Bij herhaalde authenticatiefouten: `docker compose -p teefftee -f compose.crawl.neon.yml stop crawler ladder` en controleer de sleutelbron. Wis de wachtrij niet.

Compose-standaarden: EUW/KR, continu maximaal 500 matches per cyclus, 65% budget; ladder elke 45 minuten met 25%. Nieuwe patchvensters krijgen na ophalen een eerste aggregatie; reguliere aggregatie aan het cyclus einde zodra 15 minuten verstreken zijn. `matches.patch` is tekst, geen nieuwe kolom nodig. Retentie (8 uur) kan oude rijen verwijderen. Controleer daarom groei van **19.2** in `matches by patch`, niet alleen het totaal. Vergelijk in Neon ook de speeldatums met de bevestigde uitrol per regio:

```sql
SELECT region, patch, count(DISTINCT match_id), min(game_datetime), max(game_datetime), max(fetched_at)
FROM matches WHERE set_number = 19 GROUP BY region, patch;
```

Een releasedatum is geen exact regionaal uitroltijdstip. Onderzoek afwijkingen vóór publicatie; zonder nieuwe speel- en opslagtijden is hervatting niet bevestigd.
