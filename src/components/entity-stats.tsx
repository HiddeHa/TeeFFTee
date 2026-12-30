import Link from "next/link";
import { set19UnitIndex } from "@/content/set-19-catalogue";
import type { ItemStat } from "@/lib/analysis";
import { formatDate, formatPercent, formatPlace } from "@/lib/format";
import { unitPageHref } from "@/lib/set19-anchors";

type Result = Pick<ItemStat, "id" | "name" | "games" | "avgPlace" | "top4Rate">;

export function EntityStats({ kind, result, pairs, computedAt }: {
  kind: "unit" | "item";
  result?: Result;
  pairs?: Result[];
  computedAt?: string;
}) {
  const unit = kind === "unit";
  return (
    <section className="card mt-4 p-4 text-sm">
      <h2 className="font-semibold">Set 19 · Final board stats</h2>
      {result && result.games > 0 ? (
        <>
          <p className="mt-2 flex flex-wrap gap-x-4 tabular-nums">
            <span>n={result.games.toLocaleString("en-GB")} {unit ? "boards" : "item slots"}</span>
            <span>Avg placement {formatPlace(result.avgPlace)}</span>
            <span>Top 4 {formatPercent(result.top4Rate, 0)}</span>
          </p>
          <h3 className="mt-4 font-semibold">Best {unit ? "items" : "holders"} by average placement</h3>
          {pairs?.length ? (
            <ol className="mt-1 divide-y divide-line">
              {pairs.map((pair) => {
                const champion = set19UnitIndex().get(pair.id);
                const href = unit ? `/set-19/items/${encodeURIComponent(pair.id)}` :
                  champion ? unitPageHref(champion.name) : null;
                const label = pair.name ?? pair.id;
                return (
                  <li key={pair.id} className="flex flex-wrap justify-between gap-2 py-2 [overflow-wrap:anywhere]">
                    {href ? <Link href={href} className="text-accent hover:underline">{label}</Link> : label}
                    <span className="text-xs tabular-nums">n={pair.games.toLocaleString("en-GB")} slots · Avg {formatPlace(pair.avgPlace)} · Top 4 {formatPercent(pair.top4Rate, 0)}</span>
                  </li>
                );
              })}
            </ol>
          ) : <p className="mt-2 text-muted">No measured pairings available.</p>}
          <p className="mt-2 text-xs text-muted">{computedAt && `Snapshot ${formatDate(computedAt)} · `}These results describe recorded boards, not the effect of equipping an item.</p>
        </>
      ) : <p className="mt-2 text-muted">No measured Set 19 results available for this {kind}.</p>}
      <Link href={`/ainalyses?tab=${kind}s`} className="mt-3 inline-block text-xs text-accent hover:underline">Compare all {kind}s →</Link>
    </section>
  );
}
