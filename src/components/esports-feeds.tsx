"use client";

import { useState } from "react";

import { Glyph } from "@/components/glyph";

export type EsportsFeedLink = {
  id: string;
  label: string;
  description: string;
  path: string;
};

export function EsportsFeeds({ feeds }: { feeds: EsportsFeedLink[] }) {
  const [copied, setCopied] = useState<string | null>(null);
  const [failed, setFailed] = useState<string | null>(null);

  async function copy(feed: EsportsFeedLink) {
    const url = `${window.location.origin}${feed.path}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(feed.id);
      setFailed(null);
    } catch {
      setFailed(feed.id);
      setCopied(null);
    }
  }

  return (
    <ul className="mt-3 grid gap-2 sm:grid-cols-2">
      {feeds.map((feed) => (
        <li key={feed.id} className="card flex flex-col gap-2 p-3">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-sm font-semibold">{feed.label}</p>
              <p className="mt-0.5 text-[11px] text-muted">{feed.description}</p>
            </div>
            <a
              href={feed.path}
              className="inline-flex shrink-0 items-center gap-1 text-[11px] text-accent hover:underline"
            >
              .ics <Glyph name="arrow" size={10} />
            </a>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void copy(feed)}
              className="btn btn-primary btn-sm"
            >
              <Glyph name={copied === feed.id ? "check" : "book"} size={12} />
              {copied === feed.id ? "Copied" : "Copy .ics link"}
            </button>
            <code className="min-w-0 truncate text-[11px] text-muted">{feed.path}</code>
          </div>
          {failed === feed.id ? (
            <p className="text-[11px] text-bad">
              Copy failed — open the .ics link and copy its address from the browser instead.
            </p>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
