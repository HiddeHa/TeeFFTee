import Link from "next/link";
import { notFound } from "next/navigation";
import { EntityStats } from "@/components/entity-stats";
import { ItemIcon } from "@/components/item-icon";
import { set19 } from "@/content/set-19";
import { analyseBoards } from "@/lib/analysis";
import { loadItemCatalogue } from "@/lib/items";

export const dynamic = "force-dynamic";

export default async function ItemPage({ params }: { params: Promise<{ item: string }> }) {
  const { item: id } = await params;
  const analysis = await analyseBoards(set19.number);
  const result = analysis.kind === "ok" ? analysis.itemStats.find((row) => row.id === id) : undefined;
  const item = result ?? (await loadItemCatalogue(set19.number))?.get(id);
  if (!item) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
      <Link href="/ainalyses?tab=items" className="text-xs text-muted hover:text-accent">← Item stats</Link>
      <h1 className="mt-4 flex items-center gap-3 text-2xl font-semibold [overflow-wrap:anywhere]">
        <ItemIcon item={{ ...item, id }} size={40} />
        {item.name ?? id}
      </h1>
      <EntityStats kind="item" result={result} pairs={result?.bestUnits}
        computedAt={analysis.kind === "ok" ? analysis.summary.computedAt : undefined} />
    </div>
  );
}
