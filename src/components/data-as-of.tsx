import type { CompStats } from "@/content/types";
import type { CompListItem } from "@/lib/data";
import { formatDate } from "@/lib/format";
import { DataNote } from "./data-note";

type DatedStats = Pick<CompStats, "computedAt">;

/** The newest `computedAt` across a page's rows; null when none is readable. */
export function latestComputedAt(
  stats: ReadonlyArray<DatedStats | null | undefined>,
): string | null {
  let newest: { iso: string; at: number } | null = null;

  for (const entry of stats) {
    const iso = entry?.computedAt;
    if (!iso) continue;

    const at = new Date(iso).getTime();
    if (Number.isNaN(at)) continue;

    if (newest === null || at > newest.at) newest = { iso, at };
  }

  return newest?.iso ?? null;
}

/** One listComps scope; count classified boards, not unique matches. */
export function DataAsOf({ comps }: { comps: readonly CompListItem[] }) {
  const stats = comps.flatMap(({ visibleStats }) =>
    visibleStats && visibleStats.games > 0 ? [visibleStats] : [],
  );
  if (!stats.length) return <DataNote>No comp sample for this patch.</DataNote>;

  const computedAt = latestComputedAt(stats);
  const boards = stats.reduce((sum, row) => sum + row.games, 0);
  return (
    <span className="text-xs text-muted">
      {comps[0]?.statsSource === "crawl" ? "Master+ crawl" : "Editorial snapshot"}
      {` · ${boards.toLocaleString("en-GB")} comp boards · `}
      {computedAt ? `as of ${formatDate(computedAt)}` : "date unavailable"}
    </span>
  );
}
