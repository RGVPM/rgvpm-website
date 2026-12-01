import type { Metadata } from "next";
import Link from "next/link";
import { canonical, breadcrumbSchema, SITE, socialMeta } from "@/lib/site";
import PageHero from "@/components/PageHero";
import InnerCTA from "@/components/InnerCTA";
import JsonLd from "@/components/JsonLd";

/**
 * The free tools hub, and the menu's "Tools" link. Same hat cards as the
 * services hub so it reads as part of the same site. Add a tool here, in
 * the footer, the sitemap and llms.txt when one ships.
 */
type Tool = { name: string; sub: string; text: string; href: string; cta: string };

const TOOLS: Tool[] = [
  {
    name: "ScanRank",
    sub: "+ AI readiness score",
    text: "Enter your website and get a score out of 100 on whether Google and AI assistants like ChatGPT can find and understand it, with a fix for each problem.",
    href: "/scanrank",
    cta: "Score my site",
  },
  {
    name: "Ad Checker",
    sub: "+ will Meta reject your ad?",
    text: "Drop in your Facebook or Instagram ad and tap Grade. You get a pass or fail, the words that could get it flagged, and what to write instead.",
    href: "/med-spa-ad-checker",
    cta: "Check my ad",
  },
];

const url = canonical("/tools");
const title = "Free Marketing Tools for Med Spas";
const description =
  "Free tools from RGV Performance Marketing: ScanRank scores how well Google and AI assistants can read your website, and the Ad Checker grades your Meta ad before you spend.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  ...socialMeta({ url, title: `${title} | ${SITE.name}`, description }),
};

export default function ToolsHub() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Tools", path: "/tools" },
          ]),
        ]}
      />
      <main>
        <PageHero
          tone="blue"
          eyebrow="Free tools"
          title={
            <>
              Check Your Marketing.
              <br />
              <span style={{ color: "var(--navy)" }}>Free, in a Minute.</span>
            </>
          }
          subtitle="Tools we built for our own clients, open to everyone. No sign-up needed to see your results."
          crumbs={[{ name: "Home", path: "/" }, { name: "Tools", path: "/tools" }]}
        />

        <section className="rg-svc-band" style={{ background: "#fff" }}>
          <div className="rg-container">
            <ul className="rg-hats" style={{ marginTop: 0 }}>
              {TOOLS.map((t, i) => (
                <li key={t.href} className="rg-reveal">
                  <Link href={t.href} className="rg-hat">
                    <span className="rg-hat-pill">Tool {String(i + 1).padStart(2, "0")}</span>
                    <h2 className="rg-display rg-hat-title">{t.name}</h2>
                    <p className="rg-hat-sub">{t.sub}</p>
                    <span className="rg-hat-rule" aria-hidden="true" />
                    <p className="rg-hat-text">{t.text}</p>
                    <p className="rg-hat-from">Free</p>
                    <span className="rg-hat-more">
                      {t.cta} <span aria-hidden="true">→</span>
                    </span>
                  </Link>
                </li>
              ))}
              <li className="rg-reveal">
                <a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer" className="rg-hat rg-hat--navy">
                  <span className="rg-hat-pill">Want it fixed?</span>
                  <h2 className="rg-display rg-hat-title">Talk to Our Team</h2>
                  <p className="rg-hat-sub">+ we&rsquo;ll fix what the tools found</p>
                  <span className="rg-hat-rule" aria-hidden="true" />
                  <p className="rg-hat-text">
                    Got a low score or a failed ad? Book a quick call and we&rsquo;ll walk
                    through what to fix first.
                  </p>
                  <span className="rg-hat-more">
                    Book with us! <span aria-hidden="true">→</span>
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </section>

        <InnerCTA />
      </main>
    </>
  );
}
