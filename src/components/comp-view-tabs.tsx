import Link from "next/link";

import { classNames } from "@/lib/format";

/**
 * Board / Stats — two routes, not one page with a query parameter.
 *
 * Carry the validated tier and style filters across both routes.
 */
const VIEWS = [
  { key: "board", label: "Board", href: "/meta" },
  { key: "stats", label: "Stats", href: "/meta/stats" },
] as const;

export type CompView = (typeof VIEWS)[number]["key"];

export function CompViewTabs({ active, tier, style }: { active: CompView; tier: string; style: string }) {
  const query = new URLSearchParams();
  if (tier) query.set("tier", tier);
  if (style) query.set("style", style);
  return (
    <nav aria-label="View" className="flex items-center gap-1 border-b border-line">
      {VIEWS.map((tab) => (
        <Link
          key={tab.key}
          href={query.size ? `${tab.href}?${query}` : tab.href}
          aria-current={active === tab.key ? "page" : undefined}
          className={classNames(
            "relative px-3 py-2.5 text-sm font-semibold transition-colors",
            active === tab.key ? "text-fg" : "text-muted hover:text-fg",
          )}
        >
          {tab.label}
          {active === tab.key ? (
            <span className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-accent" />
          ) : null}
        </Link>
      ))}
    </nav>
  );
}
