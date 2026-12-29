import Link from "next/link";

import { AssetImage } from "@/components/asset-image";
import { Glyph, Tag, type GlyphName } from "@/components/glyph";
import { ItemIcon } from "@/components/item-icon";
import { TierBadge } from "@/components/tier-badge";
import { comps } from "@/content/comps";
import { metaBriefs } from "@/content/meta-read-set-19";
import { set19UnitIndex } from "@/content/set-19-catalogue";
import type { GuideBoard, GuideCompRef, GuideRow, ResolvedItem } from "@/content/types";
import { COST_BORDER } from "@/lib/costs";
import { classNames } from "@/lib/format";
import type { ItemIndex } from "@/lib/items";

/**
 * Symbol-led guide blocks.
 *
 * Guides describe decisions; the page should not read as a wall of prose. These
 * blocks pair a short label with the unit and item icons the site already
 * resolves, so the reader scans a plan instead of parsing it.
 *
 * Identity follows the same rule as every other catalogue lookup: an unknown id
 * shows its raw id and never a guessed name.
 */

const unitIndex = set19UnitIndex();

/** Render **bold** key phrases inside short guide copy. */
export function InlineText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, index) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={index} className="font-semibold text-fg">
            {part.slice(2, -2)}
          </strong>
        ) : (
          <span key={index}>{part}</span>
        ),
      )}
    </>
  );
}

function resolveItem(id: string, index: ItemIndex | null): ResolvedItem {
  const item = index?.get(id) ?? null;
  return { id, name: item?.name ?? null, imageUrl: item?.imageUrl ?? null };
}

function initials(label: string): string {
  const words = label
    .replace(/^SET\d+_/i, "")
    .replace(/[^A-Za-z0-9 ]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 0) return "?";
  if (words.length === 1) return words[0]!.slice(0, 2).toUpperCase();
  return `${words[0]![0] ?? ""}${words[1]![0] ?? ""}`.toUpperCase();
}

function UnitIcon({
  id,
  size = 22,
  star,
}: {
  id: string;
  size?: number;
  star?: number;
}) {
  const unit = unitIndex.get(id);
  const name = unit?.name ?? id;
  const cost = unit?.cost ?? null;
  const px = `${size}px`;

  return (
    <span
      title={`${name}${cost === null ? "" : ` · ${cost}c`}${star ? ` · ${star}★` : ""}`}
      style={{ width: px, height: px }}
      className="relative block shrink-0"
    >
      <AssetImage
        src={unit?.imageUrl ?? null}
        width={size}
        height={size}
        style={{ width: px, height: px }}
        className={classNames(
          "rounded-md border-2 bg-raised object-cover",
          COST_BORDER[cost ?? 0] ?? "border-line",
        )}
        fallback={
          <span
            aria-hidden
            style={{ width: px, height: px }}
            className={classNames(
              "flex items-center justify-center rounded-md border-2 bg-raised text-[8px] font-bold uppercase text-fg/80",
              COST_BORDER[cost ?? 0] ?? "border-line",
            )}
          >
            {initials(name)}
          </span>
        }
      />
      {star && star > 1 ? (
        <span
          aria-label={`${star} star`}
          className="absolute -bottom-1 -right-1 rounded bg-ink px-0.5 text-[8px] leading-tight text-accent"
        >
          {"★".repeat(star)}
        </span>
      ) : null}
    </span>
  );
}

const ROW_TONES = {
  accent: "border-accent/35 bg-accent/10 text-accent",
  good: "border-good/35 bg-good/10 text-good",
  bad: "border-bad/35 bg-bad/10 text-bad",
  muted: "border-line bg-raised text-muted",
} as const;

export function GuideRows({
  rows,
  itemIndex,
}: {
  rows: GuideRow[];
  itemIndex: ItemIndex | null;
}) {
  return (
    <ul className="mt-3 space-y-2">
      {rows.map((row, index) => {
        const tone = row.tone ?? "muted";
        return (
          <li
            key={`${row.label}-${index}`}
            className="card flex flex-wrap items-start gap-x-2.5 gap-y-1.5 p-2.5"
          >
            <span
              className={classNames(
                "inline-flex shrink-0 items-center gap-1 rounded-md border px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide",
                ROW_TONES[tone],
              )}
            >
              {row.icon ? <Glyph name={row.icon as GlyphName} size={11} /> : null}
              {row.label}
            </span>

            {row.items && row.items.length > 0 ? (
              <span className="flex shrink-0 items-center gap-0.5">
                {row.items.map((id, itemIdx) => (
                  <ItemIcon
                    key={`${id}-${itemIdx}`}
                    item={resolveItem(id, itemIndex)}
                    size={18}
                  />
                ))}
              </span>
            ) : null}

            {row.units && row.units.length > 0 ? (
              <span className="flex flex-wrap items-center gap-1">
                {row.units.map((id) => (
                  <UnitIcon key={id} id={id} size={20} />
                ))}
              </span>
            ) : null}

            <span className="min-w-0 basis-full text-sm leading-snug text-fg/80 sm:min-w-[12rem] sm:flex-1">
              <InlineText text={row.text} />
            </span>

            {row.href ? (
              <Link
                href={row.href}
                className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold text-accent hover:underline"
              >
                {row.hrefLabel ?? "Open"}
                <Glyph name="arrow" size={10} />
              </Link>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}

export function GuideComps({
  refs,
  itemIndex,
}: {
  refs: GuideCompRef[];
  itemIndex: ItemIndex | null;
}) {
  return (
    <div className="mt-3 grid gap-2 sm:grid-cols-2">
      {refs.map((ref) => {
        const comp = comps.find((entry) => entry.slug === ref.slug && entry.published);
        if (!comp) return null;
        const brief = metaBriefs[comp.slug];
        const priorities = comp.itemPriority.slice(0, 2);

        return (
          <article key={ref.slug} className="card flex flex-col p-3">
            <div className="flex items-start gap-2">
              <TierBadge tier={brief?.rating ?? comp.tier} size="sm" />
              <div className="min-w-0 flex-1">
                <Link
                  href={`/meta/${comp.slug}`}
                  className="text-sm font-semibold hover:text-accent"
                >
                  {comp.name}
                </Link>
                <div className="mt-1 flex flex-wrap items-center gap-1">
                  {brief ? (
                    <Tag
                      icon={brief.goal === "first" ? "crown" : "shield"}
                      tone={brief.goal === "first" ? "accent" : "good"}
                      title={brief.goal === "first" ? "Play to win the lobby" : "Built for a reliable top 4"}
                    >
                      {brief.goal === "first" ? "First" : "Top 4"}
                    </Tag>
                  ) : null}
                  <Tag icon="clock">{ref.when}</Tag>
                  <span className="text-[10px] text-muted">{comp.playstyle}</span>
                </div>
              </div>
            </div>

            {brief ? (
              <p className="mt-2 flex items-start gap-1.5 text-[11px] leading-snug text-fg/80">
                <Glyph name="target" size={11} className="mt-0.5 shrink-0 text-accent" />
                <span>{brief.winCondition}</span>
              </p>
            ) : null}

            {comp.preconditions.length > 0 ? (
              <div className="mt-3 text-sm">
                <h4 className="font-semibold text-accent">Play only if</h4>
                <ul className="mt-1 list-disc space-y-1 pl-4">
                  {comp.preconditions.map((condition) => (
                    <li key={condition}><InlineText text={condition} /></li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="mt-2 flex flex-wrap gap-1.5">
              {comp.board.map((slot) => (
                <UnitIcon key={slot.id} id={slot.id} size={24} star={slot.star} />
              ))}
            </div>

            {priorities.length > 0 ? (
              <h4 className="mt-3 text-sm font-semibold text-accent">Item priority</h4>
            ) : null}
            <ul className="mt-2 space-y-1">
              {priorities.map((entry) => {
                const unit = unitIndex.get(entry.unitId);
                return (
                  <li
                    key={entry.unitId}
                    className="flex flex-wrap items-center gap-1.5 text-xs text-muted"
                  >
                    <span className="w-16 shrink-0 truncate">{unit?.name ?? entry.unitId}</span>
                    <span className="flex items-center gap-0.5">
                      {entry.chain.slice(0, 3).map((id, index) => (
                        <ItemIcon
                          key={`${id}-${index}`}
                          item={resolveItem(id, itemIndex)}
                          size={24}
                        />
                      ))}
                    </span>
                  </li>
                );
              })}
            </ul>

            {comp.stages.length > 0 ? (
              <details className="mt-3 border-t border-line text-sm">
                <summary className="cursor-pointer py-3 font-semibold text-accent">Stage plan</summary>
                <ol className="space-y-2">
                  {comp.stages.map(({ stage, plan }) => (
                    <li key={stage}>
                      <strong>Stage {stage}: </strong><InlineText text={plan} />
                    </li>
                  ))}
                </ol>
              </details>
            ) : null}
            <p className="mt-2 text-sm leading-snug text-muted">
              <InlineText text={ref.note} />
            </p>
          </article>
        );
      })}
    </div>
  );
}

export function GuideBoardView({
  board,
  itemIndex,
}: {
  board: GuideBoard;
  itemIndex: ItemIndex | null;
}) {
  const comp = board.compSlug
    ? comps.find((entry) => entry.slug === board.compSlug && entry.published)
    : null;
  const slots = board.units ?? comp?.board ?? [];
  if (slots.length === 0) return null;
  const title = board.title ?? comp?.name ?? "Sample board";

  return (
    <div className="card mt-3 p-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-accent">
          <Glyph name="layers" size={12} />
          {title}
        </p>
        {comp ? (
          <Link
            href={`/meta/${comp.slug}`}
            className="inline-flex items-center gap-1 text-[11px] text-accent hover:underline"
          >
            Full comp <Glyph name="arrow" size={10} />
          </Link>
        ) : null}
      </div>

      <div className="mt-3 grid grid-cols-[repeat(auto-fit,minmax(8rem,1fr))] gap-2">
        {slots.map((slot) => {
          const unit = unitIndex.get(slot.id);
          const name = unit?.name ?? slot.id;
          const cost = unit?.cost ?? null;
          const star = slot.star ?? 2;
          const items = slot.items ?? [];
          return (
            <div
              key={slot.id}
              className="flex items-center gap-2 rounded-lg border border-line bg-raised p-2"
              title={name}
            >
              <span
                style={{ width: "34px", height: "34px" }}
                className="relative block shrink-0"
              >
                <AssetImage
                  src={unit?.imageUrl ?? null}
                  width={34}
                  height={34}
                  style={{ width: "34px", height: "34px" }}
                  className={classNames(
                    "rounded-md border-2 bg-surface object-cover",
                    COST_BORDER[cost ?? 0] ?? "border-line",
                  )}
                  fallback={
                    <span
                      aria-hidden
                      style={{ width: "34px", height: "34px" }}
                      className={classNames(
                        "flex items-center justify-center rounded-md border-2 bg-surface text-[9px] font-bold uppercase text-fg/80",
                        COST_BORDER[cost ?? 0] ?? "border-line",
                      )}
                    >
                      {initials(name)}
                    </span>
                  }
                />
              </span>
              <div className="min-w-0">
                <p className="truncate text-[11px] font-semibold text-fg/90">{name}</p>
                <p className="text-[9px] text-accent" aria-label={`${star} star`}>
                  {"★".repeat(star)}
                </p>
                {items.length > 0 ? (
                  <span className="mt-0.5 flex gap-0.5">
                    {items.map((id, index) => (
                      <ItemIcon
                        key={`${id}-${index}`}
                        item={resolveItem(id, itemIndex)}
                        size={14}
                      />
                    ))}
                  </span>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>

      {board.note ? (
        <p className="mt-2.5 text-[11px] leading-snug text-muted">
          <InlineText text={board.note} />
        </p>
      ) : null}
    </div>
  );
}
