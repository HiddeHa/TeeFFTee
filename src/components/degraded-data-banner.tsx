import Link from "next/link";

import { degradedDataReasons, type DataHealth } from "@/lib/data-health";

import { Glyph } from "./glyph";

/**
 * Shown on the meta pages when the data is not healthy: the aggregate is older
 * than 120 minutes, the unclassified rate is above 15%, or there is no sample.
 * Same numbers as /api/health?maxAgeMinutes=120, so a reader sees what a
 * monitor sees.
 */
export function DegradedDataBanner({ health }: { health: DataHealth | null }) {
  const reasons = degradedDataReasons(health);
  if (reasons.length === 0) return null;

  return (
    <div
      role="status"
      className="mb-4 rounded-lg border border-bad/40 bg-bad/10 px-3 py-2 text-[12px] text-bad"
    >
      <span className="inline-flex items-center gap-1.5 font-semibold">
        <Glyph name="bolt" size={12} /> Degraded data
      </span>{" "}
      <span>{reasons.join("; ")}.</span>{" "}
      <Link href="/meta/stats" className="font-semibold underline hover:text-fg">
        See data health
      </Link>
    </div>
  );
}
