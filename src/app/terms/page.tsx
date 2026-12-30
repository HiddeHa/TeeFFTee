import type { Metadata } from "next";

import { DataNote } from "@/components/data-note";
import { LegalSection } from "@/components/legal-section";
import { RIOT_DISCLAIMER, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms of service",
  description: `The terms that apply to using ${site.name} and booking coaching.`,
  alternates: { canonical: "/terms" },
};

/**
 * Concept text, not legal advice (task #t-5a6158).
 *
 * It describes the site as it works today: no accounts are needed, sign-in is
 * optional (Sign in with Freebuff), visits are counted with cookieless Umami and
 * coaching is arranged by email instead of a booking tool. Operator details that
 * only Hidde can confirm (legal name, country, jurisdiction) are deliberately not
 * invented here — they are announced as "on request" and flagged in the note on
 * the page. Have this reviewed before publishing or accepting payments.
 */
export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6">
      <header className="py-12">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">
          Legal
        </p>
        <h1 className="mt-3 text-3xl font-semibold">Terms of service</h1>
        <p className="mt-3 text-sm text-muted">
          Last updated: 30 December 2026. Operator: {site.name}, a personal project. Operator
          details are given on request — see section 12.
        </p>
      </header>

      <DataNote>
        Concept text for review, not legal advice. It matches how the site works today: no
        account needed, optional Sign in with Freebuff, cookieless Umami analytics and
        coaching by email. The operator&apos;s legal name, country and jurisdiction still have
        to be confirmed before this counts as a finished terms page.
      </DataNote>

      <LegalSection n={1} title="Agreement">
        <p>
          By using {site.name} (the “site”) you agree to these terms. If you do not agree, do
          not use the site. These terms apply to the website and to coaching services arranged
          through it.
        </p>
      </LegalSection>

      <LegalSection n={2} title="What this site is">
        <p>
          {site.name} publishes aggregate statistics and commentary about Teamfight Tactics, a
          game owned by Riot Games, together with offers for one-to-one coaching. The
          statistics are computed from matches retrieved through the Riot Games API. The
          commentary is opinion. You do not need an account to read anything on the site, and
          signing in does not unlock extra pages.
        </p>
      </LegalSection>

      <LegalSection n={3} title="No affiliation with Riot Games">
        <p>{RIOT_DISCLAIMER}</p>
        <p>
          Riot Games does not sponsor or endorse this site, and has no responsibility for its
          content.
        </p>
      </LegalSection>

      <LegalSection n={4} title="Acceptable use">
        <p>You agree not to:</p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>
            scrape, mirror or resell the site's data, or place unreasonable load on it;
          </li>
          <li>attempt to access parts of the site that are not public;</li>
          <li>use the site in any way that breaks Riot Games' own terms or policies.</li>
        </ul>
      </LegalSection>

      <LegalSection n={5} title="Coaching services">
        <p>
          Coaching is arranged by email; there is no booking or payment flow on the site. The
          format, price, time and payment method of a session are agreed in writing before it
          takes place. Sessions are personal to the buyer, are not transferable, and are not a
          licence to resell the material.
        </p>
        <p>
          Rescheduling and cancellation are agreed per session in that same email conversation.
          If a session is cancelled by the operator, the amount paid for it is refunded.
          Nothing in these terms removes rights you have under mandatory consumer law in your
          country.
        </p>
      </LegalSection>

      <LegalSection n={6} title="No guarantee of results">
        <p>
          Coaching is advice. It is not a promise of a rank, a placement or an outcome, and no
          refund is offered on the basis of results. We do not play on your account, and we
          will refuse any request to do so.
        </p>
      </LegalSection>

      <LegalSection n={7} title="Intellectual property">
        <p>
          The written analysis, comp names and site design are ours. Game assets, champion
          names and patch information belong to Riot Games and are used under Riot's community
          and developer policies.
        </p>
      </LegalSection>

      <LegalSection n={8} title="Third-party links and services">
        <p>
          The site relies on third parties, including a hosting provider, a database provider,
          Umami for visit statistics and Freebuff for optional sign-in. Links to Discord,
          Twitch or social platforms leave this site. We do not control those services and are
          not responsible for their content or their handling of your data.
        </p>
      </LegalSection>

      <LegalSection n={9} title="Availability and changes">
        <p>
          The site is provided as-is and may be unavailable, incomplete or wrong. Statistics
          depend on third-party data that can be delayed, rate-limited or changed without
          notice. We may change, suspend or discontinue any part of the site at any time. When
          these terms change, the date at the top of this page changes with them.
        </p>
      </LegalSection>

      <LegalSection n={10} title="Limitation of liability">
        <p>
          To the extent permitted by law, we are not liable for indirect or consequential
          loss, loss of data, or loss arising from decisions you make about a video game.
          Nothing here limits liability that cannot be limited by law.
        </p>
      </LegalSection>

      <LegalSection n={11} title="Governing law">
        <p>
          These terms are governed by the laws of the country in which the operator is
          established, without regard to conflict-of-law rules, and the courts of that country
          have jurisdiction. This does not take away the protection of the mandatory consumer
          law of the country where you live.
        </p>
      </LegalSection>

      <LegalSection n={12} title="Contact">
        <p>
          Questions about these terms, or a request for the operator&apos;s registered details:{" "}
          <a href={`mailto:${site.contactEmail}`} className="text-accent hover:underline">
            {site.contactEmail}
          </a>
          .
        </p>
      </LegalSection>
    </div>
  );
}
