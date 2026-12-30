import type { NextConfig } from "next";

/**
 * The comp pages live at /meta as of 2026-11-15. The old /comps paths stay as
 * permanent redirects so inbound links, bookmarks and anything already indexed
 * keep working — including comp slugs and the stats view.
 */
const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/guides/ap-flex-fast-8-9", destination: "/guides/opener-ap-or-ad#ap", permanent: true },
      { source: "/guides/ad-flex-fast-8-9", destination: "/guides/opener-ap-or-ad#ad", permanent: true },
      // No homepage for now: the root lands on the meta page. The old homepage
      // component stays at src/app/page.tsx so it can be restored without rewrite.
      { source: "/", destination: "/meta", permanent: false },
      { source: "/comps", destination: "/meta", permanent: true },
      { source: "/comps/stats", destination: "/meta/stats", permanent: true },
      { source: "/comps/:slug", destination: "/meta/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
