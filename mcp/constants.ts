/**
 * Shared constants for TFT Coach, the public read-only MCP server.
 *
 * Set 19 / patch 19.2 is the live sample. The crawl labels every game 19.2 by
 * game date (patch 19.2 started 15 Dec, with the 19.2b update on 18 Dec), so the
 * wording for measured cards names the patch the numbers actually come from.
 */
export const SET_NUMBER = 19;
export const DEFAULT_PATCH = "19.2";
export const RULES_LABEL = "19.2";
export const MEASURED_WORDING = `${DEFAULT_PATCH} ladder games, ${RULES_LABEL} rules`;
export const RANK_BUCKET = "master+";
export const REGION_LABEL = "EUW + KR";

export const SERVER_NAME = "tft-coach";
export const SERVER_TITLE = "TFT Coach";
export const SERVER_VERSION = "1.0.0";

/** The production origin the site and the MCP endpoint are published on. */
export const PUBLIC_SITE_URL = "https://site-1900fe11ad604367a670f605b0e64000.freebuff.page";
export const MCP_PATH = "/api/mcp";
export const PUBLIC_MCP_URL = `${PUBLIC_SITE_URL}${MCP_PATH}`;
export const DOCS_PATH = "/mcp";

export const SAMPLE_PROMPT = "I have Ahri 2 and two belts at 4-1, what should I play?";
