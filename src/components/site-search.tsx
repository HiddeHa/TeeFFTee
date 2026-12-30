"use client";

import Link from "next/link";
import { useRef, useState } from "react";

type SearchLink = { label: string; href: string; kind: string };

function normalize(text: string) {
  return text.toLowerCase().normalize("NFD").replace(/[^a-z0-9]/g, "");
}

export function SiteSearch({ links }: { links: SearchLink[] }) {
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const term = normalize(query);
  const matches = term ? links.filter(({ label, href }) =>
    normalize(label).includes(term) || normalize(href.split("/").pop() ?? "").includes(term)
  ).sort((a, b) => Number(normalize(b.label) === term) - Number(normalize(a.label) === term)) : [];
  const visible = open && !!query.trim();

  return (
    <div
      role="search"
      aria-label="Site"
      className="relative z-10 w-full md:max-w-sm md:flex-1"
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={event => {
        if (event.nativeEvent.isComposing) return;
        if (event.key === "Escape") {
          event.preventDefault();
          input.current?.focus();
          setQuery("");
          setOpen(false);
          return;
        }
        if (!matches.length) return;
        const results = Array.from(event.currentTarget.querySelectorAll("a"));
        if (event.key === "Enter" && event.target === input.current) {
          results[0]?.click();
        } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
          event.preventDefault();
          setOpen(true);
          const index = results.findIndex(link => link === event.target);
          const next = index + (event.key === "ArrowDown" ? 1 : -1);
          (results[next] ?? input.current)?.focus();
        }
      }}
    >
      <input
        ref={input}
        type="search"
        aria-label="Search comps, guides and champions"
        placeholder="Search comps, guides and champions"
        className="min-h-11 w-full rounded-lg border border-line bg-raised px-3 text-base focus:border-accent md:text-sm"
        value={query}
        onFocus={() => setOpen(true)}
        onClick={() => setOpen(true)}
        onChange={event => { setQuery(event.target.value); setOpen(true); }}
      />
      <span role="status" className="sr-only">{visible && `${matches.length} results`}</span>
      {visible && (
        <div className="absolute inset-x-0 top-full mt-1 max-h-[45dvh] overflow-y-auto rounded-lg border border-line bg-surface p-1 shadow-xl">
          {!matches.length && <p className="p-3 text-sm text-muted">No results. Try a champion name or a shorter search.</p>}
          {matches.map(({ href, label, kind }) => (
            <Link key={href} href={href} prefetch={false}
              onClick={() => { setQuery(""); setOpen(false); }}
              className="flex min-h-11 items-center justify-between gap-2 rounded-md px-3 text-sm hover:bg-raised focus:bg-raised focus:text-accent"
            >
              {label}<span className="text-xs text-muted">{kind}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
