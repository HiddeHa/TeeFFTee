# Crawl schedule: 6 cycles a day

The hosted crawler (`compose.crawl.neon.yml` -> `worker/schedule.ts`) runs at
fixed UTC times:

| Slot (UTC) | Slot (Amsterdam, CET) |
|---|---|
| 00:00 | 01:00 |
| 04:00 | 05:00 |
| 08:00 | 09:00 |
| 12:00 | 13:00 |
| 16:00 | 17:00 |
| 20:00 | 21:00 |

That is **6 cycles a day, about 42 a week, up to 300 matches per cycle**
(1,800 matches a day). This is the schedule the running container has used
(`CRAWL_SCHEDULE_TIMES_UTC=00:00,04:00,08:00,12:00,16:00,20:00`,
`CRAWL_FETCH_LIMIT=300`). Earlier docs said 5 cycles x 60; that was the old
free-plan estimate, not what the container ran. The container, these docs, the
README and the site (Data health on `/meta/stats` and `/about`) now all say
6 x 300.

A restart of the container (for example by the daily Riot key refresh) waits
for the next slot; it does not add a cycle. Override the times with
`CRAWL_SCHEDULE_TIMES_UTC`, e.g. `01:30,08:00,14:00,20:00`.

Each cycle does: seed ladders once a day (first cycle after a UTC date change),
discover matches, fetch `CRAWL_FETCH_LIMIT` matches (default 300), bootstrap new
patch windows, prune raw matches older than `CRAWL_RETENTION_HOURS` (8), then
rebuild `comp_stats` and the AInalyses `board_patterns`.

## Operation budget: 6 x 300 does not fit the Prisma free plan

The hosted database is Prisma Postgres. The free plan allows **200,000
operations a month**. The old 5 x 60 estimate was about 137,000 a month,
including the daily ladder job and room for site reads.

At 6 x 300 the estimate is far higher. One fetched match costs about 10
operations. 300 matches per cycle is about 3,000 operations, and 6 cycles a day
is about **18,000 operations a day, or about 540,000 a month**, before:

- discovery: 60 players per cycle, 6 cycles a day, about 360 queries/day
  (~10,800 a month);
- prune, aggregate, patterns: about 100-200 operations per cycle
  (~18,000-36,000 a month);
- the ladder job once a day: about 250 operations/day (~7,500 a month);
- site reads through the same database.

So the real schedule is roughly **2.7 to 3 times the free-plan limit**. That
is the honest number. Do not lower `CRAWL_FETCH_LIMIT` or the cycle count
silently to make it fit.

**Decision needed from Hidde (not made in week 1):**

1. Move the operations to a paid Prisma Postgres plan (or another Postgres
   plan) that covers ~600,000+ operations a month, and keep 6 x 300; or
2. Move the crawler database to an always-on host (see the Docker AutoStart
   item); or
3. Change the public claim to a schedule that does fit the free plan, for
   example 6 x 60 or 5 x 60 matches per cycle (about 120,000-150,000
   operations a month before site reads). This is a visible change to the
   public claim and to the site wording, so it needs an explicit yes.

Until then the container keeps running 6 x 300 and is the source of truth.

## Pending queue

`match_queue` holds stale pending rows (6,142 rows, oldest 26 Dec) because
retention only prunes done/failed rows. The crawler claims newest first and now
ignores pending rows older than `CRAWL_QUEUE_MAX_AGE_HOURS` (default 48), so old
ids cannot eat the fetch budget. Deleting the old hosted rows is a separate
risky step that waits for Hidde's yes; a `crawler_cycles` table (missed cycles
visible on the site and in health) is also a hosted schema change that waits
for Hidde's yes.

## Monitoring: `/api/health?maxAgeMinutes=120`

`GET https://teeffteevercel.vercel.app/api/health?maxAgeMinutes=120` answers
HTTP 200 with `"status":"ok"` when the database is reachable, the corpus has a
sample and both the last crawl and the last aggregation are at most 120 minutes
old. It answers HTTP 503 with `"status":"stale"` (and `strictness.exceeded`
naming `crawl` and/or `stats`), `"empty"` or `"down"` otherwise. A manual check:

```bash
curl -s "https://teeffteevercel.vercel.app/api/health?maxAgeMinutes=120"
```

Without an outside monitor nothing on this laptop watches the endpoint while
Docker or the network is down, so use an external uptime monitor:

1. Create a free HTTP(s) monitor (for example UptimeRobot or cron-job.org).
2. URL: `https://teeffteevercel.vercel.app/api/health?maxAgeMinutes=120`
3. Interval: every 15 minutes. Method GET. Expected status: 200.
4. Alert to Hidde's email when the status is not 200 (or when the body does
   not contain `"status":"ok"`).
5. Keep the check on 120 minutes: two missed 4-hour cycles would exceed it, so
   any missed cycle or stopped Docker Desktop raises the alert.

## Restarting after a change

```bat
docker compose -f compose.crawl.neon.yml up -d --build
docker compose -f compose.crawl.neon.yml logs -f crawler
```

The crawler log shows the next scheduled cycle time, then one cycle at each
slot. Riot 401/403/429 responses are logged with the HTTP status, region and
path (never the key).
