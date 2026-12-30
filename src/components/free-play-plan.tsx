import Link from "next/link";

import { Glyph } from "@/components/glyph";

const steps = [
  {
    title: "2-1 · Check your opener",
    tip: "Rod and Tear point to AP, Sword and Bow to AD. Wait for your 3-2 shop before committing.",
    slug: "opener-ap-or-ad",
  },
  {
    title: "First item",
    tip: "No clear damage pair? Build a tank item first and keep your carry options open.",
    slug: "item-economy",
  },
  {
    title: "4-2 · Roll or level?",
    tip: "If your tank falls before the second cast, upgrade your front. Save for 9 only after the board holds.",
    slug: "roll-or-level",
  },
];

export function FreePlayPlan() {
  return (
    <section>
      <h2 className="text-lg font-semibold">Free play plan · Fast 8 or 9</h2>
      <ol className="mt-2 grid gap-3 md:grid-cols-3">
        {steps.map(({ title, tip, slug }) => (
          <li key={slug}>
            <Link href={`/guides/${slug}`} className="card block h-full p-3 hover:border-accent/40">
              <span className="flex items-center justify-between text-sm font-semibold text-accent">
                {title} <Glyph name="arrow" size={14} />
              </span>
              <p className="mt-1 text-sm text-muted">{tip}</p>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
