import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Glyph, Tag, type GlyphName } from "@/components/glyph";
import {
  GuideBoardView,
  GuideComps,
  GuideRows,
  InlineText,
} from "@/components/guide-blocks";
import { archivedGuides, getGuide, guideEvidence, guides } from "@/content/guides";
import type { GuideCategory } from "@/content/types";
import { formatDate } from "@/lib/format";
import { loadItemCatalogue } from "@/lib/items";

type Params = Promise<{ slug: string }>;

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

export function generateStaticParams() {
  return [...guides, ...archivedGuides].map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return { title: "Guide not found" };

  const archived = archivedGuides.includes(guide);
  const title = archived ? `Archive · ${guide.patch} · ${guide.title}` : guide.title;
  const description = archived ? `Historical guide for patch ${guide.patch}. Not current advice.` : guide.dek;
  return {
    title,
    description,
    robots: archived ? { index: false } : undefined,
    alternates: { canonical: `/guides/${guide.slug}` },
    openGraph: {
      title,
      description,
      url: `/guides/${guide.slug}`,
    },
  };
}

export default async function GuidePage({ params }: { params: Params }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const archived = archivedGuides.includes(guide);
  const followUp: Record<string, string> = {
    "item-economy": "opener-ap-or-ad",
    "opener-ap-or-ad": "strongest-board",
    "strongest-board": "positioning-basics",
    "positioning-basics": "roll-or-level",
    "roll-or-level": "gold-income",
    "gold-income": "reroll-or-move-on",
    "reroll-or-move-on": "roll-or-level",
    "reading-a-tier-list": "reroll-or-move-on",
  };
  const next = guides.find(entry => entry.slug === followUp[slug])
    ?? guides.find(entry => entry !== guide && entry.category === guide.category)
    ?? guides.find(entry => entry.slug === "roll-or-level" && entry !== guide);
  const related = guides
    .filter((entry) => entry !== guide && entry !== next && entry.category === guide.category)
    .slice(0, 4);
  const sources = guide.sources ?? [];
  const rounds = new Map<string, string>();
  for (const section of guide.sections) {
    if (!guide.lesson || section.id === "practice") continue;
    const text = [section.heading, ...section.blocks.map(block => block.kind === "paragraph" ? block.text : "")].join(" ");
    for (const round of text.match(/\b[2-6]-[1-7]\b/g) ?? []) {
      if (!rounds.has(round) || text.startsWith(round) || text.includes("At " + round)) rounds.set(round, section.id);
    }
  }
  const itemIndex = await loadItemCatalogue(guide.setNumber);
  const categoryMeta = CATEGORY_META[guide.category];

  return (
    <div className="mx-auto max-w-5xl px-4 pb-12 sm:px-6">
      <nav className="flex flex-wrap items-center gap-1 pt-5 text-xs text-muted">
        <Link href="/guides" className="inline-flex items-center gap-1 hover:text-accent">
          <Glyph name="arrow" size={10} className="rotate-180" /> Guides
        </Link>
        <span className="px-1.5">/</span>
        <span className="truncate text-fg/70">{guide.title}</span>
      </nav>

      {archived && (
        <aside className="card mt-3 border-accent p-4">
          <strong>Archive · Patch {guide.patch} · {guide.updatedAt}</strong>
          <p>Not current advice. Results cover 19.1 games, not just 19.1c. External lists may have changed.</p>
          <Link href="/guides" className="text-accent hover:underline">See current lessons →</Link>
        </aside>
      )}
      <header className="mt-3 max-w-3xl">
        <div className="flex flex-wrap items-center gap-1.5">
          <Tag icon={categoryMeta.icon} tone={categoryMeta.tone}>
            {guide.category}
          </Tag>
          <Tag icon="flame" tone="accent">
            Patch {guide.patch}
          </Tag>
          {guide.lesson && <Tag icon="book">{guide.lesson.level} · {guide.lesson.moment}</Tag>}
          <Tag icon="clock">{guide.readingMinutes} min read</Tag>
          <Tag icon="check">Reviewed {formatDate(guide.updatedAt)}</Tag>
        </div>
        <h1 className="mt-3 text-2xl font-semibold leading-tight sm:text-4xl">{guide.title}</h1>
        <p className="mt-2.5 flex items-start gap-1.5 text-[13px] text-fg/80">
          <Glyph name="target" size={13} className="mt-0.5 shrink-0 text-accent" />
          <span>{guide.answers}</span>
        </p>
      </header>

      {/* Quick answer: what to do, in two or three lines, before any detail. */}
      <section className="mt-5 max-w-3xl rounded-xl border border-accent/35 bg-accent/10 p-4">
        <h2 className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-accent">
          <Glyph name="bolt" size={12} /> Quick answer{!archived && " · Advice"}
        </h2>
        <ul className="mt-2 space-y-1.5">
          {guide.quickAnswer.map((line, lineIndex) => (
            <li key={lineIndex} className="flex gap-2 text-sm leading-snug text-fg/90">
              <span aria-hidden className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
              <span>
                <InlineText text={line} />
              </span>
            </li>
          ))}
        </ul>
      </section>

      <nav aria-label="Guide shortcuts" className="mt-3 flex flex-wrap gap-2 text-sm">
        <a href="#steps" className="btn btn-ghost">Game plan</a>
        {Array.from(rounds, ([round, id]) => <a key={round} href={`#${id}`} className="btn btn-ghost">{round}</a>)}
        <a href="#guide-sources" className="btn btn-ghost">Sources ({sources.length})</a>
        <a href="#mistakes" className="btn btn-ghost">Mistakes</a>
        {guide.lesson && <a href="#practice" className="btn btn-ghost">Practice</a>}
      </nav>
      {next && <Link href={`/guides/${next.slug}`} className="mt-3 inline-block text-sm text-accent hover:underline">Next guide → {next.title}</Link>}

      {/* Key numbers as stat cards, with the honest scope underneath. */}
      <section className="mt-4 max-w-3xl" aria-label="Key numbers">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {guide.stats.items.map((stat) => (
            <div key={stat.label} className="card p-3">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">
                {stat.label}
              </p>
              <p className="mt-1 text-xl font-semibold tabular-nums text-fg">{stat.value}</p>
              {stat.detail ? (
                <p className="mt-0.5 text-[10px] leading-snug text-muted">{stat.detail}</p>
              ) : null}
            </div>
          ))}
        </div>
        <p className="mt-1.5 flex items-start gap-1 text-[10px] leading-snug text-muted">
          <Glyph name="chart" size={10} className="mt-0.5 shrink-0" />
          <span>{guide.evidence && <strong>{guide.evidence[0].label} · </strong>}{guide.stats.scope}</span>
        </p>
      </section>

      {/* The measured-versus-judgement rule, visible on every guide. */}
      <section id="guide-sources" className="mt-4 grid max-w-3xl scroll-mt-24 gap-2 sm:grid-cols-2">
        <p className="text-sm text-muted sm:col-span-2">
          {sources.length ? <a href="#references" className="text-accent underline">View linked sources</a> : "No external sources linked"}
          {archived && " · Historical data only"}
        </p>
        {guideEvidence(guide).map(entry => (
          <div key={entry.label} className="card p-3.5">
            <h2 className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-accent">
              <Glyph name="chart" size={12} /> {entry.label}
            </h2>
            <p className="mt-1.5 text-[13px] leading-relaxed text-fg/80">{entry.text}</p>
          </div>
        ))}
        <div className="card p-3.5">
          <h2 className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-muted">
            <Glyph name="swords" size={12} /> {archived ? "Judgement" : "Advice"}
          </h2>
          <p className="mt-1.5 text-[13px] leading-relaxed text-fg/80">{guide.judgement}</p>
        </div>
      </section>

      <div id="steps" className="mt-8 scroll-mt-24 lg:grid lg:grid-cols-[190px_minmax(0,1fr)] lg:gap-8">
        <aside className="mb-6 lg:mb-0">
          <nav
            aria-label="Contents"
            className="card p-3 lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] lg:overflow-auto"
          >
            <p className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-muted">
              <Glyph name="book" size={11} /> Contents
            </p>
            <ol className="mt-2 flex flex-wrap gap-x-2 gap-y-1 lg:flex-col lg:gap-0.5">
              {guide.sections.map((section, sectionIndex) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="flex items-baseline gap-1.5 rounded px-1 py-0.5 text-[11px] leading-snug text-fg/70 hover:bg-raised hover:text-accent"
                  >
                    <span className="w-4 shrink-0 text-right text-[9px] tabular-nums text-muted">
                      {sectionIndex + 1}
                    </span>
                    <span>{section.heading}</span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#mistakes"
                  className="flex items-baseline gap-1.5 rounded px-1 py-0.5 text-[11px] leading-snug text-fg/70 hover:bg-raised hover:text-accent"
                >
                  <span className="w-4 shrink-0 text-right text-[9px] tabular-nums text-muted">
                    {guide.sections.length + 1}
                  </span>
                  <span>Common mistakes</span>
                </a>
              </li>
            </ol>
          </nav>
        </aside>

        <div className="min-w-0 max-w-3xl">
          <p className="mb-3 text-sm text-muted">{guide.dek}</p>
          {guide.sections.map((section, sectionIndex) => (
            <section
              key={section.id}
              id={section.id}
              className={sectionIndex === 0 ? "scroll-mt-24" : "mt-9 scroll-mt-24"}
            >
              <h2 className="flex items-baseline gap-2 text-lg font-semibold sm:text-xl">
                <span className="text-xs tabular-nums text-accent">{sectionIndex + 1}</span>
                {section.heading}
              </h2>
              {section.blocks.map((block, blockIndex) => {
                if (block.kind === "paragraph") {
                  return (
                    <div key={blockIndex} className="prose-block mt-3 text-sm">
                      <p>
                        <InlineText text={block.text} />
                      </p>
                    </div>
                  );
                }
                if (block.kind === "list") {
                  return (
                    <ul key={blockIndex} className="mt-3 space-y-2 text-sm">
                      {block.items.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span
                            aria-hidden
                            className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent"
                          />
                          <span>
                            <InlineText text={item} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  );
                }
                if (block.kind === "rows") {
                  return <GuideRows key={blockIndex} rows={block.items} itemIndex={itemIndex} />;
                }
                if (block.kind === "comps") {
                  return <GuideComps key={blockIndex} refs={block.items} itemIndex={itemIndex} />;
                }
                return <GuideBoardView key={blockIndex} board={block.board} itemIndex={itemIndex} />;
              })}
            </section>
          ))}

          <section id="mistakes" className="mt-10 scroll-mt-24">
            <h2 className="flex items-center gap-2 text-lg font-semibold sm:text-xl">
              <Glyph name="bolt" size={16} className="text-accent" />
              Common mistakes
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {guide.mistakes.map((mistake, mistakeIndex) => (
                <li key={mistakeIndex} className="flex gap-2">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded bg-bad/15 text-[10px] font-semibold text-bad">
                    {mistakeIndex + 1}
                  </span>
                  <span>
                    <InlineText text={mistake} />
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-9 rounded-xl border border-bad/30 bg-bad/5 p-4">
            <h2 className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-bad">
              <Glyph name="bolt" size={12} /> Where this guide is wrong
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-fg/80">{guide.counterCase}</p>
          </section>

          {sources.length > 0 ? (
            <p id="references" className="mt-5 scroll-mt-24 text-xs leading-relaxed text-muted">
              Sources checked:{" "}
              {sources.map((source, sourceIndex) => (
                <span key={source.href}>
                  {sourceIndex > 0 ? (sourceIndex === sources.length - 1 ? " and " : ", ") : ""}
                  <a
                    href={source.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent hover:underline"
                  >
                    {source.label}
                  </a>
                </span>
              ))}
              . The conclusions are this site&apos;s own.
            </p>
          ) : null}

          <nav aria-label="Guide order" className="mt-9">
            {next ? (
              <Link
                href={`/guides/${next.slug}`}
                className="card group flex flex-col p-3 text-right transition-colors hover:border-accent/40 sm:items-end"
              >
                <span className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-muted">
                  Next <Glyph name="arrow" size={10} />
                </span>
                <span className="mt-1 text-sm font-semibold leading-snug group-hover:text-accent">
                  {next.title}
                </span>
              </Link>
            ) : null}
          </nav>

          {related.length > 0 ? (
            <section className="mt-9">
              <h2 className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-muted">
                <Glyph name="layers" size={12} /> Related {guide.category.toLowerCase()} guides
              </h2>
              <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                {related.map((entry) => (
                  <li key={entry.slug}>
                    <Link
                      href={`/guides/${entry.slug}`}
                      className="card group flex h-full items-center justify-between gap-2 p-3 text-sm font-medium transition-colors hover:border-accent/40 hover:text-accent"
                    >
                      <span className="leading-snug">{entry.title}</span>
                      <Glyph name="arrow" size={11} className="shrink-0" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <p className="mt-6">
            <Link
              href="/guides"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
            >
              <Glyph name="arrow" size={11} className="rotate-180" /> All guides
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
