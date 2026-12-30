import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { NextConfig } from "next";

// A git worktree has its own root, but node_modules is a junction to the main checkout.
// Point Turbopack at the main checkout in that case so the production build works in a worktree too.
const turbopackRoot = (() => {
  try {
    const here = path.dirname(fileURLToPath(import.meta.url));
    const m = /^gitdir:\s*(.+)$/m.exec(fs.readFileSync(path.join(here, ".git"), "utf8"));
    if (!m) return undefined;
    const rel = m[1]?.trim();
    if (!rel) return undefined;
    const gitDir = path.resolve(here, rel);
    const common = fs.readFileSync(path.join(gitDir, "commondir"), "utf8").trim();
    const root = path.dirname(path.resolve(gitDir, common));
    return fs.existsSync(path.join(root, "node_modules", "next", "package.json")) ? root : undefined;
  } catch {
    return undefined;
  }
})();

/**
 * The comp pages live at /meta as of 2026-11-15. The old /comps paths stay as
 * permanent redirects so inbound links, bookmarks and anything already indexed
 * keep working — including comp slugs and the stats view.
 */
const nextConfig: NextConfig = {
  ...(turbopackRoot ? { turbopack: { root: turbopackRoot } } : {}),
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/guides/ap-flex-fast-8-9", destination: "/guides/opener-ap-or-ad#ap", permanent: true },
      { source: "/guides/ad-flex-fast-8-9", destination: "/guides/opener-ap-or-ad#ad", permanent: true },
      // No homepage for now: the root lands on the meta page. The old homepage
      // component stays at src/app/page.tsx so it can be restored without rewrite.
      { source: "/", destination: "/meta", permanent: false },
      { source: "/leaderboards", destination: "/players", permanent: true },
      { source: "/comps", destination: "/meta", permanent: true },
      { source: "/comps/stats", destination: "/meta/stats", permanent: true },
      { source: "/comps/:slug", destination: "/meta/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
