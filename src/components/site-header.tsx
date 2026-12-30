import Link from "next/link";

import { comps } from "@/content/comps";
import { guides } from "@/content/guides";
import { set19Units } from "@/content/set-19";
import { site } from "@/content/site";
import { META_STATS_PATCH } from "@/lib/data";
import { unitPageHref } from "@/lib/set19-anchors";
import { SiteSearch } from "./site-search";

import { AuthControl } from "./auth-control";
import { CoachingCTA } from "./coaching-cta";
import { SiteNav } from "./site-nav";

// Send only link labels and destinations to the browser, not the content files.
const searchLinks = [
  ...comps.filter(c => c.published && c.setNumber === site.setNumber)
    .map(c => ({ label: c.name, href: `/meta/${c.slug}`, kind: "Comp" })),
  ...guides.map(g => ({ label: g.title, href: `/guides/${g.slug}`, kind: "Guide" })),
  ...set19Units.map(u => ({ label: u.name, href: unitPageHref(u.name), kind: "Champion" })),
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-ink/95 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3 py-3">
          <Link href="/" className="flex items-center gap-2.5">
            <span
              aria-hidden
              className="flex h-7 w-7 items-center justify-center rounded-md bg-accent text-sm font-black text-[#1a1204]"
            >
              m
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-sm font-semibold tracking-tight">{site.name}</span>
              <span className="mt-1 text-[11px] text-muted">
                Set {site.setNumber} · patch {META_STATS_PATCH}
              </span>
            </span>
          </Link>

          <div className="flex items-center gap-3 md:order-last">
            {/* A client island: reading the session server-side would make every
                page dynamic, because this header is in the root layout. */}
            <AuthControl />
            <CoachingCTA variant="header" placement="header" />
          </div>
          <SiteSearch links={searchLinks} />
        </div>

        <SiteNav />
      </div>
    </header>
  );
}
