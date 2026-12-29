# Ontbrekende S- en A-comps — Set 19, 29 december 2026, 18:48 UTC

**Eerst de patchtoewijzing controleren, niet de tiergrenzen verlagen.** De live bronnen tonen 19.2b, maar `/meta` vraagt 19.1 op. Twee externe eindborden zonder eigen kaart worden lokaal wél herkend, onder een andere naam. True Damage Senna belandt zelfs bij Slayer Viego zonder Viego op het bord.

**Blokkade:** geen toegang tot productieaggregaten of gedateerde export in deze werkmap. De 25 gepubliceerde Set 19-comps hebben allemaal `stats: null`. De verdeling hieronder is dus de redactionele terugval, niet de gemeten live verdeling. Onbekend is hoeveel borden verkeerd zijn ingedeeld en welke comps live onder S/A vallen. Vraag de crawlerbeheerder om de tellingen onderaan vóór publicatie.

## Bronnen en vergelijkbaarheid

- [Riot 19.2](https://teamfighttactics.leagueoflegends.com/en-us/news/game-updates/teamfight-tactics-patch-19-2/) is de hoofdpatch. [TFT Academy](https://tftacademy.com/tierlist/comps) toont 19.2b, zes uur geleden bijgewerkt; alleen tierkoppen leesbaar, geen stemmen geteld. [Mobalytics](https://mobalytics.gg/tft/team-comps) gaf HTTP 403.
- **B** = [tft.build](https://tft.build/comps/), 19.2, 16–29 december, 15.396 ranked games, Diamond+ KR/EUW/NA. Bevat dus ook wedstrijden vóór de balanswijziging van 18 december. Onder 200 games blijft hun eerdere tier staan.
- **E** = [EmblemComp](https://emblemcomp.gg/tier-list), 19.2, ranked, dagelijks, vooral gemiddelde plaats; rang en regio niet vermeld. De uitlezing stopt in A. Een streep is geen negatieve beoordeling.
- **T** = [tactics.tools](https://tactics.tools/team-compositions/latest/top), Ranked Master+, laatste twee dagen, regio niet gespecificeerd. Gemiddelde plaats en top-4, geen letters. De paginatitel noemt ten onrechte Set 15; alleen herkenbare Set 19-borden gebruikt. Geen expliciet b-filter. De drie populaties niet samenvoegen.

## Kandidaten

Selectie: alle zichtbare S-borden en A-signalen voor ontbrekende of lager ingeschaalde varianten, plus drie vergelijkingsborden. Eigen kolom = **n / gemiddelde plaats / top-4 % / Wilson-ondergrens %** voor Master+ op de actieve patch; `?` is onbekend, niet nul. Huidig = fallback 19.1; advies = redactionele hypothese voor 19.2b, geen override van een gemeten tier.

| Carry en kern | B | E | T plaats / top-4 | Eigen | Huidig → advies | Waarom |
|---|---|---|---|---|---|---|
| [Senna](https://tft.build/comps/true-damage-senna/), Amumu, Ekko, Kennen | S | — | — | ? / ? / ? / ? | ontbreekt → S toetsen | 4,1 en 57% bij 1.631 externe games; eigen herkenning mist de carry. |
| Qiyana, Evelynn, Gragas, Ekko, Kennen | S | S | 3,99 / 60,5% | ? / ? / ? / ? | A → S toetsen | Twee S-letters en 2.799 top-4 uit 4.628 bij T, externe Wilson 59,06%. |
| [Draven](https://tft.build/comps/illbeats-draven/), Kai'Sa, Braum, Illaoi, Vayne | A | S | 4,20 / 54,8% | ? / ? / ? / ? | A → A | Illbeats en Trickshot delen de kern. T noemt het duo K/DA; zonder volledige kern daar slechts indicatief. |
| Bodyguard Jax, Seraphine, Nasus | S | S | 4,33 / 52,1% | ? / ? / ? / ? | S → S redactioneel | Beide letters bevestigen S; T haalt zelfs bruto geen 55%. |
| Pentakill Mordekaiser Fast 9 | B | S | — | ? / ? / ? / ? | ontbreekt → geen tier | Niet gelijkstellen aan `pentakill-reroll` (B, Kayle/Yorick); tegengestelde letters. |
| [Jazz Jinx](https://tft.build/comps/jazz-jinx/), Yuumi, Shyvana | A | A | — | ? / ? / ? / ? | ontbreekt → A toetsen | Beide A; splits van Jazz Frontline (B) en Ionic Spark. |
| Ionic Spark Jinx, Shyvana, Aurora, Elise | B | A | — | ? / ? / ? / ? | B → B | B meldt slechts 47% top-4; Jazz-resultaten niet bijtellen. |
| Trickshot Vayne | A | A | — | ? / ? / ? / ? | ontbreekt → A toetsen | Andere carry dan Draven; controleer overlap met Draven en Juggernaut vóór nieuwe kaart. |
| Juggernaut Vayne, Zac, Pyke | A | A | 4,42 / 53,0% | ? / ? / ? / ? | A → A | T bevestigt Vayne/Zac, niet alle flexslots. |
| Gu Feng Xayah, Wukong | A | A | 4,28 / 53,3% | ? / ? / ? / ? | A → A | Zelfde duo, geen S-signaal. |
| Classical Thresh | — | A | — | ? / ? / ? / ? | ontbreekt → uitstellen | Thresh zit al bij Jhin en Vladimir; aparte carryvariant niet bevestigd. |

### Herkenning getest

`worker/assign.ts` kiest de beste kernoverlap, standaard ≥60% plus eventuele verplichte trait. Een carry is niet verplicht. Met `assignBoard`, de 25 gepubliceerde signatures (`definingTrait ?? null` zoals bij synchronisatie) en de gelinkte eindborden:

- Senna → `slayer-viego` via Amumu/Yasuo/Yone (3/5). Jazz Jinx → `jazz-frontline` via Lucian/Galio/Mel/Smeech (4/5); slechts 2/5 bij `full-ionic-spark`.
- Illbeats Draven → `trickshot-draven` (5/5). Eerste Qiyana-bord uit T `initialData.groups[0].full.comps` → `renegade-qiyana` (5/5). De T-cijfers voor Qiyana komen uit de hele `full`-groep, niet dit ene bord.

Dit zijn classificatietests, geen frequenties. Zoek Senna en Jazz Jinx ook **binnen al toegewezen borden**, niet alleen bij ongeclassificeerde. Vergelijk de tellingen vóór en na splitsen zonder dubbeltelling.

## Reproductie en ontbrekende meting

Op `615b179` zonder stijl- of tierfilter: **S 4 · A 14 · B 4 · C 3**. Vanuit de repo:

```sh
npx --no-install tsx -e "import {set19Comps} from './src/content/comps-set-19'; import {compTier} from './src/components/comp-filters'; const c=set19Comps.filter(x=>x.published); for(const t of ['S','A','B','C'])console.log(t,c.filter(x=>compTier({...x,visibleStats:null})===t).length)"
```

`src/content/site.ts` en `patches.ts` staan op 19.1. `worker/normalize.ts` kiest override, anders numerieke major.minor, anders nieuwste gedeclareerde setpatch. Een onleesbare versie kan daardoor nog als 19.1 tellen; de parser onderscheidt geen b-patch. Controleer per regio `matches.patch`, `game_version`, `game_datetime` en de ingestelde override. Splits 19.2b op bevestigde regionale ingangsuren en heraggregeer indien nodig; alleen het sitelabel wijzigen herstelt geen oude metingen.

Vraag deze export per patch op (niet uitgevoerd). `listComps()` gebruikt `master+` over alle beschikbare regio's (geconfigureerd EUW/KR); het betreft ladderherkomst, niet gegarandeerd de rang van elke deelnemer.

```sql
SELECT c.slug, s.patch, sum(s.games) AS n, sum(s.place_sum) AS places,
       sum(s.top4_count) AS k
FROM comps c LEFT JOIN comp_stats s ON s.comp_id = c.comp_id
  AND s.rank_bucket = 'master+' AND s.patch IN ('19.1','19.2','19.2b')
WHERE c.set_number = 19 AND c.published
GROUP BY c.slug, s.patch ORDER BY c.slug, s.patch;
```

Neem per venster alle 25 slugs als basis. Bij n > 0: plaats = places/n, top-4 = k/n, ondergrens = `wilsonLowerBound(k,n)` uit `src/lib/confidence.ts` (z=1,96). `compTier` gebruikt ongerond S ≥55%, A ≥50%, B ≥43%, anders C. Tel ontbrekende rijen apart en gebruik alleen voor de UI-reproductie `metaBriefs[slug]?.rating ?? comp.tier`. Rekenvoorbeeld, geen crawl: 56% top-4 geeft bij n=100 **46,23% (B)** en bij n=5.000 **54,62% (A)**. Een lagere tier dan elders bewijst dus op zichzelf geen fout.
