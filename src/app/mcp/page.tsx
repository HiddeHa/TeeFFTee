import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

import { Glyph, Tag } from "@/components/glyph";
import {
  DEFAULT_PATCH,
  MEASURED_WORDING,
  PUBLIC_MCP_URL,
  SAMPLE_PROMPT,
  SET_NUMBER,
} from "../../../mcp/constants";

export const metadata: Metadata = {
  title: "TFT Coach MCP server",
  description:
    "Connect Claude Desktop, Claude Code, Codex or Freebuff to TeeFFTee's public read-only MCP server for measured Set 19 TFT ladder stats.",
  alternates: { canonical: "/mcp" },
};

const TOOLS = [
  {
    name: "list_comps",
    args: "patch?, minGames?",
    body: "Best comps with name, pick rate, win rate, average placement and games. Defaults to the current patch and at least 20 games.",
  },
  {
    name: "get_comp",
    args: "name",
    body: "Units, items per unit, traits, leveling notes and the measured cards for one comp.",
  },
  {
    name: "unit_stats",
    args: "name",
    body: "Average placement, games and best items for one champion.",
  },
  {
    name: "item_stats",
    args: "name",
    body: "Average placement, games, boards and best holders for one item.",
  },
  {
    name: "trait_stats",
    args: "name",
    body: "Average placement, games, average activation tier and common units for one trait.",
  },
  {
    name: "how_to_use",
    args: "none",
    body: "A short guide to the tools, the answer rules and the current patch.",
  },
];

function CodeBlock({ children }: { children: string }) {
  return (
    <pre className="mt-2 overflow-x-auto rounded-lg border border-line bg-ink/70 p-3 font-mono text-[11px] leading-relaxed text-fg/85">
      <code>{children}</code>
    </pre>
  );
}

function Step({ n, children }: { n: number; children: ReactNode }) {
  return (
    <li className="flex gap-2.5 text-sm leading-relaxed text-fg/80">
      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded bg-accent/15 text-[11px] font-semibold text-accent">
        {n}
      </span>
      <span className="min-w-0 flex-1">{children}</span>
    </li>
  );
}

export default function McpDocsPage() {
  const codexToml = `[mcp_servers.tft_coach]
url = "${PUBLIC_MCP_URL}"`;
  const freebuffJson = `{
  "mcpServers": {
    "tft-coach": {
      "url": "${PUBLIC_MCP_URL}"
    }
  }
}`;

  return (
    <div className="mx-auto max-w-3xl px-4 pb-12 sm:px-6">
      <header className="py-7 sm:py-9">
        <div className="flex flex-wrap items-center gap-1.5">
          <Tag icon="spark" tone="accent">
            MCP server
          </Tag>
          <Tag icon="check">Read-only</Tag>
          <Tag icon="info">No login · no key</Tag>
          <Tag icon="flame">Set {SET_NUMBER} · {DEFAULT_PATCH}</Tag>
        </div>
        <h1 className="mt-3 text-2xl font-semibold leading-tight sm:text-4xl">
          TFT Coach, a public MCP server for measured TFT stats.
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
          Connect Claude Desktop, Claude Code, Codex or Freebuff to one web address.
          Your assistant asks for comps, units, items or traits, gets the measured
          ladder numbers, and answers with units, items and traits. Every answer
          states how many games it is based on.
        </p>
      </header>

      <section className="card p-4 sm:p-5">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-accent">
          Public MCP URL
        </p>
        <CodeBlock>{PUBLIC_MCP_URL}</CodeBlock>
        <p className="mt-2.5 text-xs leading-relaxed text-muted">
          Streamable HTTP, POST only (stateless). The server reads the same Neon
          Postgres sample as the site: Set {SET_NUMBER}, patch {DEFAULT_PATCH}, Master+ · EUW + KR.
          It never writes, and it needs no account or API key.
        </p>
        <p className="mt-2 text-xs leading-relaxed text-muted">
          Measured cards keep the site wording:{" "}
          <span className="font-semibold text-fg/85">&ldquo;{MEASURED_WORDING}&rdquo;</span>.
          Augments are empty in the data, so version 1 leaves them out.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-semibold">Tools</h2>
        <div className="mt-3 overflow-hidden rounded-xl border border-line bg-surface">
          {TOOLS.map((tool, index) => (
            <div
              key={tool.name}
              className={`flex flex-col gap-1 px-3.5 py-3 sm:flex-row sm:items-baseline sm:gap-4 ${
                index > 0 ? "border-t border-line/70" : ""
              }`}
            >
              <div className="shrink-0 sm:w-48">
                <p className="font-mono text-xs font-semibold text-accent">{tool.name}</p>
                <p className="font-mono text-[10px] text-muted">{tool.args}</p>
              </div>
              <p className="text-[13px] leading-relaxed text-fg/80">{tool.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-9">
        <h2 className="text-xl font-semibold">Add it in Claude Desktop</h2>
        <ol className="mt-3 space-y-2.5">
          <Step n={1}>Open Claude Desktop and go to Customize → Connectors.</Step>
          <Step n={2}>
            Choose <strong className="text-fg">+ Add</strong>, then{" "}
            <strong className="text-fg">Add custom connector</strong>.
          </Step>
          <Step n={3}>
            Enter the name <code className="text-fg/85">TFT Coach</code> and paste the
            MCP URL above.
          </Step>
          <Step n={4}>
            Choose <strong className="text-fg">No sign in</strong> and click Add.
          </Step>
          <Step n={5}>
            In a chat, open the connector picker and switch TFT Coach on.
          </Step>
        </ol>
      </section>

      <section className="mt-9">
        <h2 className="text-xl font-semibold">Add it in Claude Code</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Run this command, then check that the server is listed:
        </p>
        <CodeBlock>{`claude mcp add --transport http tft-coach ${PUBLIC_MCP_URL}
claude mcp list`}</CodeBlock>
      </section>

      <section className="mt-9">
        <h2 className="text-xl font-semibold">Add it in Codex</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Add the remote HTTP server with the Codex CLI:
        </p>
        <CodeBlock>{`codex mcp add tft-coach --url ${PUBLIC_MCP_URL}`}</CodeBlock>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Or add the table to <code className="text-fg/85">~/.codex/config.toml</code>:
        </p>
        <CodeBlock>{codexToml}</CodeBlock>
      </section>

      <section className="mt-9">
        <h2 className="text-xl font-semibold">Add it in Freebuff</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          In Freebuff Desktop, open <strong className="text-fg">Integrations</strong> →
          <strong className="text-fg"> Custom</strong>, add a server named{" "}
          <code className="text-fg/85">tft-coach</code> with the MCP URL above, approve
          it, and choose which tools it may call.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          For the Freebuff CLI, add the server to{" "}
          <code className="text-fg/85">.agents/mcp.json</code> in your project (or{" "}
          <code className="text-fg/85">~/.agents/mcp.json</code> for every project):
        </p>
        <CodeBlock>{freebuffJson}</CodeBlock>
      </section>

      <section className="mt-9 rounded-xl border border-accent/35 bg-accent/10 p-4 sm:p-5">
        <h2 className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-accent">
          <Glyph name="bolt" size={12} /> Sample prompt
        </h2>
        <p className="mt-2.5 text-base font-medium leading-snug text-fg">
          &ldquo;{SAMPLE_PROMPT}&rdquo;
        </p>
        <p className="mt-2 text-[13px] leading-relaxed text-fg/75">
          Ask this after you add the server. The assistant calls{" "}
          <code className="text-fg/90">list_comps</code> and{" "}
          <code className="text-fg/90">get_comp(&quot;Choreographer Ahri&quot;)</code>, checks
          Ahri and item samples, and answers with a real comp, items and traits, each
          with the number of games behind the number.
        </p>
      </section>

      <section className="mt-9">
        <h2 className="text-xl font-semibold">Answer rules</h2>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-fg/80">
          <li className="flex gap-2">
            <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
            <span>Every answer says how many games it is based on.</span>
          </li>
          <li className="flex gap-2">
            <span aria-hidden className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
            <span>
              Measured cards keep the site wording: &ldquo;{MEASURED_WORDING}&rdquo;.
            </span>
          </li>
          <li className="flex gap-2">
            <span aria-hidden className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
            <span>Numbers come from the database. The server never invents a number.</span>
          </li>
          <li className="flex gap-2">
            <span aria-hidden className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
            <span>Unknown comp, unit, item or trait names return a clear error.</span>
          </li>
          <li className="flex gap-2">
            <span aria-hidden className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
            <span>Augments are empty in the data and are not part of version 1.</span>
          </li>
        </ul>
      </section>

      <p className="mt-9 flex flex-wrap items-center gap-2 text-xs text-muted">
        <Glyph name="chart" size={12} className="text-accent" />
        <Link href="/meta" className="text-accent hover:underline">
          Meta
        </Link>
        <span>· measured comps and boards</span>
        <span>·</span>
        <Link href="/about" className="text-accent hover:underline">
          Methodology
        </Link>
      </p>
    </div>
  );
}
