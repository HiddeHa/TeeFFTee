import type { Metadata } from "next";
import Link from "next/link";

import { Glyph } from "@/components/glyph";
import { FreePlayPlan } from "@/components/free-play-plan";
import { archivedGuides, guides } from "@/content/guides";
import type { GuideCategory } from "@/content/types";

export const metadata: Metadata = {
  title: "Guides",
  description:
    "TFT Set 19 guides: choose your first item, decide between AP and AD, and learn when to stop rolling. Check each guide for its patch.",
  alternates: { canonical: "/guides" },
};

const categories: GuideCategory[] = ["Comps", "Items", "Leveling", "Economy", "Basics"];
const groups = categories.map((category) => ({
  category,
  entries: guides.filter((guide) => guide.category === category),
})).filter(({ entries }) => entries.length);

export default function GuidesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-10 sm:px-6">
      <header className="py-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">Set 19 · Patch listed per guide</p>
        <h1 className="mt-2 text-2xl font-semibold sm:text-3xl">TFT guides</h1>
      </header>
      <FreePlayPlan />
      <nav aria-label="Guide categories" className="mt-5 flex flex-wrap gap-2">
        {groups.map(({ category, entries }) => (
          <a key={category} href={`#${category}`} className="btn btn-ghost">
            {category} · {entries.length}
          </a>
        ))}
      </nav>
      {groups.map(({ category, entries }) => (
        <section key={category} id={category} className="mt-7 scroll-mt-24">
          <h2 className="text-lg font-semibold">{category}</h2>
          <ul className="mt-2 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {entries.map((guide) => (
              <li key={guide.slug} className="min-w-0">
                <Link href={`/guides/${guide.slug}`} className="card group block h-full p-4 hover:border-accent/40 hover:bg-raised">
                  <span className="flex items-center gap-1 text-xs text-muted">
                    <Glyph name="clock" size={12} /> {guide.readingMinutes} min · Patch {guide.patch}
                    <Glyph name="arrow" size={13} className="ml-auto text-accent" />
                  </span>
                  <h3 className="mt-2 font-semibold leading-snug group-hover:text-accent">{guide.title}</h3>
                  <p className="mt-1 text-sm text-muted">{guide.answers}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <details className="card mt-8 p-4">
        <summary className="cursor-pointer font-semibold">Previous patches · Archive ({archivedGuides.length})</summary>
        <p className="mt-2 text-sm text-muted">Historical advice and samples, not current recommendations.</p>
        <ul className="mt-2 space-y-2 text-sm">
          {archivedGuides.map((guide) => (
            <li key={guide.slug}>
              <Link href={`/guides/${guide.slug}`} className="text-accent hover:underline">
                Archive · {guide.patch} · {guide.title}
              </Link>
            </li>
          ))}
        </ul>
      </details>
      <div className="mt-8 flex flex-wrap gap-2">
        <Link href="/meta" className="btn btn-ghost">Compare comps</Link>
        <Link href="/coaching" className="btn btn-ghost">Optional 1:1 coaching</Link>
      </div>
    </div>
  );
}
