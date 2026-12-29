"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

import { site } from "@/content/site";
import { classNames } from "@/lib/format";

type NavItem = { href: string; label: string; primary?: boolean };

const groups: { title: string; links: NavItem[] }[] = [
  {
    title: "Game",
    links: [
      { href: "/meta", label: "Meta", primary: true },
      { href: "/guides", label: "Guides", primary: true },
      { href: `/patch/${site.currentPatch}`, label: "Patch notes" },
      { href: "/set-19", label: "Set 19" },
    ],
  },
  {
    title: "Tools",
    links: [
      { href: "/teambuilder", label: "Teambuilder", primary: true },
      { href: "/tier-lists", label: "My tier lists" },
      { href: "/ainalyses", label: "AInalyses" },
      { href: "/lab", label: "Lab" },
    ],
  },
  {
    title: "Competition",
    links: [
      { href: "/leaderboards", label: "Leaderboards", primary: true },
      { href: "/esports", label: "Esports", primary: true },
      { href: "/players", label: "Players" },
    ],
  },
  {
    title: "TeeFFTee",
    links: [
      { href: "/coaching", label: "Coaching" },
      { href: "/about", label: "About" },
    ],
  },
];

const links = groups.flatMap((group) => group.links);

export function SiteNav() {
  const pathname = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  const section = pathname.split("/")[1];
  const current = links.find(({ href }) => href.split("/")[1] === section);

  useEffect(() => {
    const panel = menu.current!;
    panel.open = false;
    function closeOutside(event: Event) {
      if (event.target instanceof Node && !panel.contains(event.target)) panel.open = false;
    }
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, [pathname]);

  function navLink(item: NavItem, inMenu = false) {
    return (
      <Link
        key={item.href}
        href={item.href}
        aria-current={item === current ? "page" : undefined}
        onClick={() => { if (menu.current) menu.current.open = false; }}
        className={classNames(
          "min-h-11 items-center rounded-lg px-3 text-sm transition-colors",
          inMenu ? "flex" : "hidden md:flex",
          inMenu && item.primary && "md:hidden",
          item === current ? "bg-accent/10 font-semibold text-accent" : "text-muted hover:bg-raised hover:text-fg",
        )}
      >
        {item.label}
      </Link>
    );
  }

  return (
    <nav aria-label="Main" className="relative flex items-center gap-1 pb-2">
      {links.filter((item) => item.primary).map((item) => navLink(item))}
      <details
        ref={menu}
        className="group w-full md:ml-auto md:w-auto"
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.currentTarget.open = false;
            event.currentTarget.querySelector("summary")?.focus();
          }
        }}
      >
        <summary className="flex min-h-11 cursor-pointer list-none items-center gap-3 rounded-lg border border-line bg-raised px-3 text-sm font-medium hover:border-accent/60 [&::-webkit-details-marker]:hidden">
          Menu
          {current && (
            <span className={classNames("ml-auto text-accent", current.primary && "md:hidden")}>
              {current.label}
            </span>
          )}
          <span aria-hidden className="ml-auto size-2 -translate-y-0.5 rotate-45 border-r-2 border-b-2 group-open:translate-y-0.5 group-open:rotate-225" />
        </summary>
        <div className="absolute inset-x-0 top-full grid max-h-[calc(100dvh-9rem)] grid-cols-2 gap-y-4 overflow-y-auto rounded-xl border border-line bg-surface p-3 shadow-xl md:grid-cols-4">
          {groups.map((group) => (
            <div key={group.title}>
              <p className="px-3 py-1 text-xs font-semibold tracking-wider text-fg uppercase">{group.title}</p>
              {group.links.map((item) => navLink(item, true))}
            </div>
          ))}
        </div>
      </details>
    </nav>
  );
}
