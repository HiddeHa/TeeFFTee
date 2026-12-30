import type { Metadata } from "next";
import Link from "next/link";
import { FreePlayPlan } from "@/components/free-play-plan";
import { archivedGuides, guides } from "@/content/guides";
import { GuideFinder } from "./guide-finder";

export const metadata: Metadata = {
  title: "Guides",
  description: "Search TFT decisions by question and level, from your first item to the final roll down.",
  alternates: { canonical: "/guides" },
};

// The editorial collection, not the stats pipeline, determines what's current.
const patchLessons = new Set(["reroll-or-move-on", "strongest-board", "positioning-basics", "reading-a-tier-list"]);
const cards = [...guides, ...archivedGuides].map((guide) => {
  const { slug, title, answers, category, patch, lesson, readingMinutes, quickAnswer } = guide;
  const group = archivedGuides.includes(guide) ? "Archive"
    : patchLessons.has(slug) ? "Current patch" : "Fundamentals";
  return { group, slug, title, answers, category, patch, lesson, readingMinutes,
    preview: quickAnswer[0], keywords: quickAnswer.join(" ") };
});

export default function GuidesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-10 sm:px-6">
      <header className="py-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">Set 19 · Match decisions</p>
        <h1 className="mt-1 text-2xl font-semibold sm:text-3xl">TFT guides</h1>
      </header>
      <GuideFinder cards={cards} />
      <div className="mt-8"><FreePlayPlan /></div>
      <div className="mt-8 flex flex-wrap gap-2">
        <Link href="/meta" className="btn btn-ghost">Compare comps</Link>
        <Link href="/coaching" className="btn btn-ghost">Optional 1:1 coaching</Link>
      </div>
    </div>
  );
}
