import Link from "next/link";

import { site } from "@/content/site";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-wider text-accent">404</p>
      <h1 className="mt-3 text-3xl font-semibold">Page not found</h1>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        Check the address or use one of the links below.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-primary">
          Home
        </Link>
        <Link href="/meta" className="btn btn-ghost">
          Current meta
        </Link>
        <Link href={`/patch/${site.currentPatch}`} className="btn btn-ghost">
          Patch notes
        </Link>
      </div>
    </div>
  );
}
