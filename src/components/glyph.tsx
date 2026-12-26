import type { ReactNode } from "react";

import { classNames } from "@/lib/format";

/**
 * Small, meaningful inline symbols. Each icon stands for one idea that repeats
 * across pages (rating, goal, timing, items, data, section), so a label can be
 * a symbol plus one or two words instead of a sentence.
 */
const PATHS: Record<string, ReactNode> = {
  crown: <path d="M3 18h18l-2-9-4 3-3-6-3 6-4-3-2 9Zm0 2h18" />,
  shield: <path d="M12 3 5 6v5c0 4.2 2.8 8 7 10 4.2-2 7-5.8 7-10V6l-7-3Zm-3 9 2.2 2.2L15.5 10" />,
  star: <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z" />,
  clock: <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-13v5l3.5 2" />,
  swords: <path d="M4 4h4l10 10-2 2L4 8V4Zm16 0h-4L6 14l2 2L20 8V4ZM3 21l3-3m12 0 3 3M8 16l-5 5m13-5 5 5" />,
  flame: <path d="M12 3c1 4 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 .5-3-1-6 1-8.5Z" />,
  chart: <path d="M4 20V10m6 10V4m6 16v-7m4 7H2" />,
  book: <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15ZM4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5" />,
  flask: <path d="M9 3h6m-5 0v6L5 20a1.5 1.5 0 0 0 1.3 2h11.4A1.5 1.5 0 0 0 19 20L14 9V3M7.5 15h9" />,
  wrench: <path d="M14.5 6.5a4 4 0 0 0 5 5L14 17l-3-3 5.5-5.5a4 4 0 0 1-2-2ZM11 14l-7 7-1-1 7-7" />,
  layers: <path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5" />,
  users: <path d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9c0-3.5 3-6 7-6s7 2.5 7 6m2-15a3 3 0 0 1 0 6m2 3c2.2.7 4 2.8 4 6" />,
  spark: <path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Zm7 10 .8 2.2L22 16l-2.2.8L19 19l-.8-2.2L16 16l2.2-.8L19 13Z" />,
  target: <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-5a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm0-4h.01" />,
  trophy: <path d="M8 4h8v5a4 4 0 0 1-8 0V4Zm0 1H4v2a3 3 0 0 0 4 2.8M16 5h4v2a3 3 0 0 1-4 2.8m-4 3.2v4m-4 4h8m-6-4h4v4H8v-4Z" />,
  search: <path d="m21 21-5.2-5.2M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0Z" />,
  pin: <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Zm0-8a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />,
  bolt: <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" />,
  coin: <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm2.5-12.5c-.5-.8-1.4-1.2-2.5-1.2-1.6 0-2.8.9-2.8 2.2 0 2.9 5.6 1.4 5.6 4.3 0 1.3-1.3 2.2-2.8 2.2-1.2 0-2.2-.5-2.7-1.4" />,
  arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
  check: <path d="m4 12.5 5 5L20 6.5" />,
  info: <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-10v5m0-8h.01" />,
  dots: <path d="M5 12h.01M12 12h.01M19 12h.01" />,
};

export type GlyphName = keyof typeof PATHS;

export function Glyph({
  name,
  size = 14,
  className,
  label,
}: {
  name: GlyphName;
  size?: number;
  className?: string;
  /** Accessible label. Omit when the symbol sits next to a text label. */
  label?: string;
}) {
  return (
    <svg
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? "img" : undefined}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={classNames("inline-block shrink-0", className)}
    >
      {PATHS[name]}
    </svg>
  );
}

/** Symbol + short label. Stops every page from writing its own icon row. */
export function Tag({
  icon,
  children,
  title,
  tone = "muted",
  className,
}: {
  icon: GlyphName;
  children: ReactNode;
  title?: string;
  tone?: "accent" | "muted" | "good" | "bad";
  className?: string;
}) {
  const tones = {
    accent: "border-accent/35 bg-accent/10 text-accent",
    muted: "border-line bg-raised text-muted",
    good: "border-good/35 bg-good/10 text-good",
    bad: "border-bad/35 bg-bad/10 text-bad",
  } as const;
  return (
    <span
      title={title}
      className={classNames(
        "inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-[11px] font-medium",
        tones[tone],
        className,
      )}
    >
      <Glyph name={icon} size={12} />
      {children}
    </span>
  );
}
