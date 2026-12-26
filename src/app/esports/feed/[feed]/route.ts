import { buildIcs, feedIdFromFile } from "@/lib/esports";

/**
 * GET /esports/feed/<file>.ics — four subscribable feeds from data/esports-events.json:
 * all.ics, riot.ics, community.ics, deadlines.ics.
 */
export const revalidate = 1800;

export function GET(
  _request: Request,
  context: { params: Promise<{ feed: string }> },
): Promise<Response> | Response {
  return context.params.then(({ feed }) => {
    const feedId = feedIdFromFile(feed);
    if (!feedId) {
      return new Response("Not found\n", {
        status: 404,
        headers: { "content-type": "text/plain; charset=utf-8" },
      });
    }

    const body = buildIcs(feedId);
    return new Response(body, {
      status: 200,
      headers: {
        "content-type": "text/calendar; charset=utf-8",
        "content-disposition": `inline; filename="teefftee-esports-${feedId}.ics"`,
        "cache-control": "public, max-age=1800, s-maxage=1800",
      },
    });
  });
}
