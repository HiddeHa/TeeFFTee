/**
 * Shared constants for TFT Coach, the public read-only MCP server.
 *
 * Set 19 / patch 19.1 is the live sample. The wording for measured cards is
 * copied verbatim from the site's guide pages, because the crawl labels every
 * game 19.1 even when the ruleset is 19.1c.
 */
export const SET_NUMBER = 19;
export const DEFAULT_PATCH = "19.1";
export const RULES_LABEL = "19.1c";
export const MEASURED_WORDING = "19.1 ladder games, 19.1c rules";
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
