"use client";

import Link from "next/link";
import { useState } from "react";
import { Glyph } from "@/components/glyph";
import type { Guide } from "@/content/types";

type Card = Pick<Guide, "slug" | "title" | "answers" | "category" | "patch" | "lesson" | "readingMinutes"> & {
  group: string;
  keywords: string;
  preview?: string;
};

const words = (text: string) => text.toLowerCase().match(/[a-z0-9]+/g) ?? [];
const topics: Record<string, string> = {
  "item-economy": "itemkeuze eerste item maken bouwen wachten slam first item",
  "opener-ap-or-ad": "opener kiezen speel wisselen flex",
  "reroll-or-move-on": "stop stoppen rollen reroll drie sterren contested betwiste",
  "roll-or-level": "rollen levelen goud xp weak board zwak bord 4-2",
  "gold-income": "goud rente sparen economie inkomen",
  "positioning-basics": "positie positionering plaatsen beschermen",
  "reading-a-tier-list": "tierlijst vergelijken tierlist",
};

export function filterGuides(cards: Card[], query: string, level: string) {
  const terms = words(query)
    .filter((word) => !/^(a|an|the|do|i|my|how|when|should|to|is|can|what|or|and|of|en|ik|mijn|moet|wanneer|welk|met)$/.test(word))
    .map((word) => word.replace(/^(re)?roll(ing|en|s)$/, "$1roll").replace(/^items$/, "item"));
  return cards.filter((card) => {
    if (level && card.lesson?.level !== level) return false;
    const text = words([card.slug, topics[card.slug], card.title, card.answers, card.category, card.patch,
      card.lesson?.moment, card.lesson?.objective, card.keywords].join(" ")).join(" ");
    return terms.every((term) => text.includes(term));
  });
}

export function GuideFinder({ cards }: { cards: Card[] }) {
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState("");
  const levels = new Set(cards.flatMap(({ lesson }) => lesson ? [lesson.level] : []));
  const results = filterGuides(cards, query, level);

  return (
    <>
      <div role="search" className="grid gap-3 sm:grid-cols-[1fr_13rem]">
        <label className="min-w-0 text-sm font-medium">
          What do you need to decide?
          <input type="search" placeholder="Try Rod and Belt, AP or AD, reroll…" value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="mt-1 block h-11 w-full rounded-lg border border-line bg-surface px-3 text-base placeholder:text-muted" />
        </label>
        <label className="flex items-center gap-3 text-sm font-medium sm:block">
          Level
          <select value={level} onChange={(event) => setLevel(event.target.value)}
            className="h-11 w-full rounded-lg border border-line bg-surface px-3 text-base sm:mt-1">
            <option value="">All levels</option>
            {Array.from(levels, (value) => <option key={value}>{value}</option>)}
          </select>
        </label>
      </div>
      <div className="mt-2 flex items-center justify-between text-sm text-muted">
        <span role="status">{results.length ? `${results.length} of ${cards.length} guides` : "No matches. Try fewer words."}</span>
        {(query || level) && <button className="min-h-10 text-accent" onClick={() => { setQuery(""); setLevel(""); }}>Reset</button>}
      </div>
      {Array.from(new Set(results.map((card) => card.group)), (group) => (
        <section key={group} className="mt-5">
          <h2 className="text-lg font-semibold">{group}</h2>
          {group === "Archive" && <p className="text-sm text-muted">Historical advice and results, not current recommendations.</p>}
          <ul className="mt-2 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {results.filter((card) => card.group === group).map((card) => (
              <li key={card.slug} className="min-w-0 scroll-mt-24"
                id={results.find((entry) => entry.category === card.category) === card ? card.category : undefined}>
                <Link href={`/guides/${card.slug}`} className="card group flex h-full flex-col p-4 hover:border-accent/40 hover:bg-raised">
                  <span className="flex items-center gap-2 text-xs font-medium text-accent">
                    {card.lesson ? `${card.lesson.level} · ${card.lesson.moment}` : card.group}
                    <Glyph name="arrow" size={13} className="ml-auto" />
                  </span>
                  <h3 className="mt-2 font-semibold leading-snug group-hover:text-accent">{card.title}</h3>
                  <p className="mt-1 mb-3 text-sm text-muted">{card.group === "Archive" ? card.answers : card.preview?.replaceAll("**", "")}</p>
                  <span className="mt-auto text-xs text-muted">{card.category} · Patch {card.patch} · {card.readingMinutes} min</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
