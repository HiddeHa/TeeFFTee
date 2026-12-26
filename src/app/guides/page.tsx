import type { Metadata } from "next";
import Link from "next/link";

import { Glyph, Tag, type GlyphName } from "@/components/glyph";
import { guides } from "@/content/guides";
import type { GuideCategory } from "@/content/types";

export const metadata: Metadata = {
  title: "Guides",
  description:
    "TFT Set 19 patch 19.1c guides: AP and AD flex fast 8/9, fast-9 timing, economy, item slam order, the best measured level-8 boards, comp plans and the mistakes that cost games.",
  alternates: { canonical: "/guides" },
};

const CATEGORY_META: Record<
  GuideCategory,
  { icon: GlyphName; tone: "accent" | "good" | "bad" | "muted" }
> = {
  Leveling: { icon: "arrow", tone: "accent" },
  Items: { icon: "swords", tone: "muted" },
  Comps: { icon: "layers", tone: "good" },
  Economy: { icon: "coin", tone: "accent" },
  Basics: { icon: "book", tone: "muted" },
};

const CATEGORIES: GuideCategory[] = ["Leveling", "Items", "Comps", "Economy", "Basics"];

export default function GuidesPage() {
  const counts = new Map<GuideCategory, number>();
  for (const guide of guides) {
    counts.set(guide.category, (counts.get(guide.category) ?? 0) + 1);
  }

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <header className="py-7 sm:py-9">
        <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">Guides</p>
            <h1 className="mt-1.5 text-2xl font-semibold sm:text-3xl">
              Decisions for Set 19 patch 19.1c.
            </h1>
          </div>
          <p className="flex items-center gap-1.5 text-xs text-muted">
            <Glyph name="book" size={13} className="text-accent" />
            {guides.length} guides · measured vs judgement
          </p>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {CATEGORIES.map((category) => {
            const meta = CATEGORY_META[category];
            return (
              <Tag key={category} icon={meta.icon} tone={meta.tone}>
                {category} · {counts.get(category) ?? 0}
              </Tag>
            );
          })}
        </div>
      </header>

      <ul className="grid grid-cols-1 gap-2.5 pb-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {guides.map((guide) => {
          const meta = CATEGORY_META[guide.category];
          return (
            <li key={guide.slug} className="min-w-0">
              <Link
                href={`/guides/${guide.slug}`}
                className="card group flex h-full flex-col p-3 transition-colors hover:border-accent/40 hover:bg-raised"
              >
                <div className="flex items-center justify-between gap-2">
                  <Tag icon={meta.icon} tone={meta.tone}>
                    {guide.category}
                  </Tag>
                  <span className="flex shrink-0 items-center gap-1 text-[10px] text-muted">
                    <Glyph name="clock" size={10} /> {guide.readingMinutes} min
                    <Glyph name="arrow" size={10} className="text-accent" />
                  </span>
                </div>
                <h2 className="mt-2 text-[14px] font-semibold leading-snug group-hover:text-accent">
                  {guide.title}
                </h2>
                <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-muted">
                  {guide.dek}
                </p>
              </Link>
            </li>
          );
        })}
      </ul>

      <p className="flex flex-wrap items-center gap-2 text-xs text-muted">
        <Glyph name="flame" size={12} className="text-accent" />
        <Link href="/meta" className="text-accent hover:underline">
          Meta
        </Link>
        <span>· patch boards</span>
        <span>· guides = how to decide</span>
      </p>
    </div>
  );
}
