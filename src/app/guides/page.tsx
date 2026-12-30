import type { Metadata } from "next";
import Link from "next/link";

import { FreePlayPlan } from "@/components/free-play-plan";
import { archivedGuides, guides } from "@/content/guides";
import type { GuideCategory } from "@/content/types";
import { GuideFinder } from "./guide-finder";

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

// The search reads the same current guides the categories show; the archive keeps
// its own list below, so a query never mixes patches.
const cards = groups.flatMap(({ category, entries }) => entries.map((guide) => ({
  group: category,
  slug: guide.slug,
  title: guide.title,
  answers: guide.answers,
  category: guide.category,
  patch: guide.patch,
  lesson: guide.lesson,
  readingMinutes: guide.readingMinutes,
  keywords: guide.quickAnswer.join(" "),
})));

export default function GuidesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-10 sm:px-6">
      <header className="py-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">Set 19 · Patch listed per guide</p>
        <h1 className="mt-2 text-2xl font-semibold sm:text-3xl">TFT guides</h1>
      </header>
      <FreePlayPlan />
      <GuideFinder cards={cards} />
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
