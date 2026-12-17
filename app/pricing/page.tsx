import type { Metadata } from "next";
import Link from "next/link";
import PricingPlans from "@/components/PricingPlans";
import PageHero from "@/components/PageHero";
import FaqAccordion from "@/components/FaqAccordion";
import InnerCTA from "@/components/InnerCTA";
import MobileMore from "@/components/MobileMore";
import JsonLd from "@/components/JsonLd";
import { canonical, breadcrumbSchema, faqSchema, pricingSchema, SITE, socialMeta, PLANS, WEBSITE_ONLY, BUILD_FEE, PRICING_TERMS, PLAN_DIFFERENCE, UPGRADE_LINE, PLANS_WITH_AD_SPEND, plan, usd } from "@/lib/site";
import { esAlternates } from "@/lib/es";
import { COST_GUIDES } from "@/lib/costGuides";

const url = canonical("/pricing");

/** Lowest monthly price on the site (Website only today). */
const fromPrice = Math.min(WEBSITE_ONLY.price, ...PLANS.map((p) => p.price));

export const metadata: Metadata = {
  title: "Med Spa Marketing Pricing & Plans",
  description:
    `Published med spa marketing pricing from an AI & marketing agency in Harlingen, TX. Three month-to-month plans, or a website only from ${usd(fromPrice)}/mo.`,
  alternates: { canonical: url, languages: esAlternates("/pricing") },
  ...socialMeta({
    url,
    title: `Pricing & Plans | ${SITE.name}`,
    description:
      `Three plans and a website only option from ${usd(fromPrice)}/mo. Published pricing, no contracts.`,
  }),
};

const [foundation, waitlist, department] = [plan("foundation"), plan("waitlist"), plan("department")];

// Every number below comes from PLANS / WEBSITE_ONLY / BUILD_FEE in lib/site.ts.
const pricingFaqs = [
  {
    q: "How much does RGV Performance Marketing cost?",
    a: `We have three plans. ${foundation.name} is ${usd(foundation.price)}/mo. ${waitlist.name} is ${usd(waitlist.price)}/mo plus ad spend. ${department.name} is ${usd(department.price)}/mo plus ad spend. If you just need a website, it's ${usd(WEBSITE_ONLY.price)}/mo. Every plan is month-to-month.`,
  },
  {
    q: "What's the difference between the plans?",
    a: `${PLAN_DIFFERENCE} ${UPGRADE_LINE}`,
  },
  {
    q: "Is ad spend included?",
    a: `No. ${waitlist.name} and ${department.name} cover making and running your ads. The ad spend itself is billed to you by Google and Meta directly.`,
  },
  {
    q: "Are there contracts?",
    a: "No. Every plan is month-to-month. We earn your business every month.",
  },
  {
    q: "Is there a setup fee or build fee?",
    a: `No setup fee on any of the three plans. The only fee is a one-time ${usd(BUILD_FEE)} build fee on ${WEBSITE_ONLY.name}.`,
  },
  {
    q: "Can I switch plans anytime?",
    a: "Yes. You can move up or down a plan any month. There is no contract to break.",
  },
  {
    q: "I'm already a client. Does anything change?",
    a: "No. Nothing changes. Your plan and price stay the same.",
  },
  {
    q: "Can I get just a website?",
    a: `Yes. ${WEBSITE_ONLY.name} is ${usd(WEBSITE_ONLY.price)}/mo plus a one-time ${usd(BUILD_FEE)} build fee. We build it, host it and keep it running, and you get one inbox for every lead.`,
  },
];

export default function PricingPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Pricing", path: "/pricing" },
          ]),
          faqSchema(pricingFaqs),
          pricingSchema(),
        ]}
      />
      <main>
        <PageHero
          tone="blue"
          className="rg-pricing-hero"
          eyebrow="Digital marketing pricing & plans"
          title={
            <>
              A Whole Marketing Team.
              <br />
              <span style={{ color: "var(--navy)" }}>For Less Than One Hire.</span>
            </>
          }
          subtitle="Three plans. Pick the job you want done. Month-to-month, no contracts."
          crumbs={[{ name: "Home", path: "/" }, { name: "Pricing", path: "/pricing" }]}
        >
          <ul className="rg-about-proof">
            <li>From {usd(WEBSITE_ONLY.price)}/mo website only</li>
            <li>No contracts</li>
            <li>No setup fees on plans</li>
            <li>Ad spend billed by Google &amp; Meta</li>
          </ul>
        </PageHero>
        <PricingPlans />

        {/* Plain price list: server-rendered from PLANS so crawlers and AI answer engines can read it. */}
        <section aria-labelledby="price-list-heading" className="rg-svc-band" style={{ background: "var(--cream)" }}>
          <div className="rg-container">
            <div style={{ textAlign: "center", maxWidth: 680, margin: "0 auto" }}>
              <span className="rg-pill">Price list</span>
              <h2 id="price-list-heading" className="rg-display rg-svc-h2">Every Price, In One Place</h2>
              <p className="rg-svc-body">
                {SITE.name} pricing as of today, in U.S. dollars. Three plans, plus a website only option.
              </p>
            </div>
            {/* Open on desktop; folded on phones so the page stays short. */}
            <MobileMore id="price-list" label="See every price" className="rg-compare-more rg-pricelist-more">
            <div className="rg-compare">
              <table>
                <caption className="sr-only">{SITE.name} monthly pricing</caption>
                <thead>
                  <tr>
                    <th scope="col">Plan</th>
                    <th scope="col">Price</th>
                    <th scope="col">What it includes</th>
                  </tr>
                </thead>
                <tbody>
                  {PLANS.map((p) => (
                    <tr key={p.id}>
                      <th scope="row">{p.name}</th>
                      <td>
                        {usd(p.price)}/mo{PLANS_WITH_AD_SPEND.includes(p.id) ? " + ad spend" : ""}
                      </td>
                      <td style={{ textAlign: "left" }}>{p.description}</td>
                    </tr>
                  ))}
                  <tr>
                    <th scope="row">{WEBSITE_ONLY.name}</th>
                    <td>{usd(WEBSITE_ONLY.price)}/mo</td>
                    <td style={{ textAlign: "left" }}>{WEBSITE_ONLY.description}</td>
                  </tr>
                  <tr>
                    <th scope="row">Build fee ({WEBSITE_ONLY.name.toLowerCase()})</th>
                    <td>{usd(BUILD_FEE)} one time</td>
                    <td style={{ textAlign: "left" }}>Only on {WEBSITE_ONLY.name}. No setup or build fee on the three plans.</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="rg-svc-body" style={{ textAlign: "center", marginTop: "var(--s6)" }}>
              Comparing agencies or budgets? <a href="#cost-guides" className="rg-text-link">See our cost guides</a>.
            </p>
            <ul className="rg-values" style={{ maxWidth: 820, margin: "var(--s7) auto 0" }}>
              {PRICING_TERMS.map((t) => (
                <li key={t}>
                  <span className="rg-handled-check" aria-hidden="true">✓</span>
                  <div>
                    <p>{t}</p>
                  </div>
                </li>
              ))}
            </ul>
            </MobileMore>
          </div>
        </section>

        {/* Cost guides hub (W11): every guide about what marketing costs, from lib/costGuides.ts. */}
        <section id="cost-guides" aria-labelledby="cost-guides-heading" className="rg-svc-band" style={{ background: "#fff" }}>
          <div className="rg-container" style={{ maxWidth: 960 }}>
            <div style={{ textAlign: "center", maxWidth: 680, margin: "0 auto 32px" }}>
              <span className="rg-pill">Cost guides</span>
              <h2 id="cost-guides-heading" className="rg-display rg-svc-h2">What Med Spa Marketing Costs</h2>
              <p className="rg-svc-body">
                Guides to what marketing costs, how agencies and ad platforms bill, and where to start. Prices in each one match
                the list above.
              </p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }} className="svc-grid-responsive">
              {COST_GUIDES.map((g) => (
                <Link key={g.href} href={g.href} style={{ display: "block", background: "var(--cream)", border: "1px solid var(--border)", borderRadius: "var(--r-xl)", padding: 24, textDecoration: "none" }}>
                  <span style={{ display: "block", fontSize: 17, fontWeight: 700, color: "var(--navy)" }}>{g.title}</span>
                  <span style={{ display: "block", marginTop: 8, fontSize: 15, lineHeight: 1.55, color: "var(--muted)" }}>{g.text}</span>
                  <span style={{ display: "inline-block", marginTop: 10, fontSize: 14, fontWeight: 700, color: "var(--blue-ink)" }}>
                    Read the guide <span aria-hidden="true">→</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section style={{ padding: "88px 0", background: "var(--cream)" }}>
          <div style={{ maxWidth: 1140, margin: "0 auto", padding: "0 24px" }}>
            <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 48px" }}>
              <span className="rg-pill">Pricing FAQ</span>
              <h2 className="rg-display rg-svc-h2">Questions About Pricing</h2>
            </div>
            <FaqAccordion items={pricingFaqs} />
          </div>
        </section>

        <InnerCTA heading="Not Sure Which Plan?" text="Book a quick call. We'll look at where leads are slipping and tell you which plan fits, with no pressure to buy." hidePricingLink />
      </main>
    </>
  );
}
