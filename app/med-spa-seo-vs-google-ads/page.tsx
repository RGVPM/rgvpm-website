import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import FaqAccordion from "@/components/FaqAccordion";
import InnerCTA from "@/components/InnerCTA";
import JsonLd from "@/components/JsonLd";
import { SEO_VS_ADS_PATH } from "@/lib/costGuides";
import { canonical, breadcrumbSchema, faqSchema, SITE, socialMeta, founderRef, ORGANIZATION_ID, WEBSITE_ID, WEBSITE_ONLY, BUILD_FEE, plan, usd } from "@/lib/site";

/**
 * Answer page: should a med spa start with SEO or Google Ads? (90-day plan, W11.)
 * Every price comes from PLANS (via plan) and WEBSITE_ONLY. Google facts come from the pages in SOURCES,
 * read on CHECKED. Re-read them before changing any rule on this page.
 */

const path = SEO_VS_ADS_PATH;
const url = canonical(path);
const title = "Med Spa SEO or Google Ads First?";
const description =
  "Should a med spa start with SEO or Google Ads? What each costs, how fast each starts, Google's rules for health ads, and the order we suggest.";
const CHECKED = "December 14, 2026";
const CHECKED_ISO = "2026-12-14";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  ...socialMeta({ url, title: `${title} | ${SITE.name}`, description, type: "article" }),
};

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Medspa Marketing", path: "/medspa-marketing" },
  { name: "SEO or Google Ads First?", path },
];

const foundation = plan("foundation");
const waitlist = plan("waitlist");
const department = plan("department");

const ROWS = [
  {
    q: "What you pay for",
    seo: "A monthly fee for the work: your Google Business Profile, treatment and city pages, on-page fixes and new content. Nothing per click.",
    ads: "Two parts: ad spend, paid to Google for clicks, and a fee to whoever builds and runs the campaigns.",
  },
  {
    q: "Where you show up",
    seo: "The map results and the regular results under the ads.",
    ads: "The sponsored spots at the top and bottom of the results page.",
  },
  {
    q: "How fast it starts",
    seo: "It builds over months. How long depends on your market, your competition and where your site starts.",
    ads: "Ads can run as soon as the campaign is set up and the ads pass Google's review.",
  },
  {
    q: "When you stop paying",
    seo: "Your pages and profile stay up. Without new work, competitors can pass you over time.",
    ads: "Your ads stop showing.",
  },
  {
    q: "Health ad rules",
    seo: "No ad review, but your treatment pages still need to be accurate.",
    ads: "Google restricts prescription drug terms in ads, landing pages and keywords, so ads usually name the treatment, not the drug brand.",
  },
  {
    q: "Best for",
    seo: "Steady consults from people searching near you, and treatments people research before they book.",
    ads: "A new treatment, a new location, a slow month, or testing which treatments bring in consults.",
  },
  {
    q: "With RGV Performance Marketing",
    seo: `In every plan, starting with ${foundation.name} at ${usd(foundation.price)}/mo.`,
    ads: `Starts with ${waitlist.name} at ${usd(waitlist.price)}/mo, which has SEO too. Google bills your ad spend to you directly.`,
  },
];

const SEO_FIRST = [
  "You can give it a few months and want consults that don't cost you per click.",
  "Your Google Business Profile is thin: few photos, missing services or no posts.",
  "People near you already search for what you offer, like \"Botox near me\" or \"laser hair removal near me.\"",
  "Your budget covers a monthly fee, but not ad spend on top of it.",
];

const ADS_FIRST = [
  "You just opened, added a treatment or moved, and you need consults this month.",
  "You can fund ad spend on top of the management fee, long enough to learn what works.",
  "Someone answers every call, form and text the same day, so paid clicks don't go cold.",
  "You want to test which treatments bring in consults before you build pages for them.",
];

const ORDER = [
  {
    title: "Fix the website first",
    text: "SEO and ads both send people to your site. If they can't book a consult from a phone, both waste money. In our review of 686 Texas med spa homepages, 43% had no link to an online booking platform.",
  },
  {
    title: "Finish your Google Business Profile",
    text: "Categories, services, photos, hours and your booking link. It's free, and it's what shows in the map results.",
  },
  {
    title: "Start SEO",
    text: "A clear page for each treatment and each area you serve, plus fixes to titles, links and schema so Google and AI tools can read them.",
  },
  {
    title: "Add Google Ads for one clear goal",
    text: "One treatment, one location or one slow month, with a daily budget you can keep up long enough to learn from.",
  },
  {
    title: "Track booked consults from each",
    text: "Count calls, forms and booked consults by channel. Keep what books. Cut what doesn't.",
  },
];

const PATHS = [
  { name: "SEO first", plan: foundation.name, total: `${usd(foundation.price)}/mo`, note: "Website, Google page and local SEO, one inbox, and 1 reel a week. No ad spend." },
  { name: "SEO and Google Ads", plan: waitlist.name, total: `${usd(waitlist.price)}/mo`, note: "Everything in The Foundation, plus Google ads we make and run. Plus the ad spend Google bills you." },
  { name: "SEO, Google and Meta ads", plan: department.name, total: `${usd(department.price)}/mo`, note: "Everything in The Waitlist, plus ads on Google, Facebook and Instagram and your social media. Plus ad spend." },
];

const SOURCES = [
  { label: "Google Ads Help: Healthcare and medicines policy", url: "https://support.google.com/adspolicy/answer/176031" },
  { label: "Google Ads Help: About average daily budgets", url: "https://support.google.com/google-ads/answer/6385083" },
  { label: "Google Ads Help: Cost-per-click (CPC) bidding", url: "https://support.google.com/google-ads/answer/116495" },
  { label: "Google Search Central: Do you need an SEO?", url: "https://developers.google.com/search/docs/fundamentals/do-i-need-seo" },
];

const faqs = [
  {
    q: "Is SEO or Google Ads better for a med spa?",
    a: "Neither is better for every practice. SEO builds steady consults from people searching near you, and you don't pay per click. Google Ads can bring consults sooner, but they stop when the budget stops. Most med spas do best starting with SEO and their Google Business Profile, then adding ads for a clear goal, like a new treatment or a slow month.",
  },
  {
    q: "How much should a med spa spend on Google Ads?",
    a: `There's no set number. Google Ads is an auction, and you choose an average daily budget. Google's help pages say a campaign can spend up to twice that amount on a given day, but no more than 30.4 times it in a month for most campaigns. So a $10 average daily budget tops out around $304 a month. Management is a separate fee. With us, ads start with ${waitlist.name} at ${usd(waitlist.price)}/mo, and Google bills your ad spend to you directly.`,
  },
  {
    q: "How long does med spa SEO take to work?",
    a: "Months, not days. It depends on your market, how many practices compete for the same searches, and where your site and profile start. Google's own advice for hiring an SEO is to ask what results they expect and in what timeframe. We don't promise rankings, and you should be careful with anyone who does.",
  },
  {
    q: "Can a med spa advertise Botox on Google?",
    a: "With limits. Google restricts the use of prescription drug terms in ads, landing pages and keywords, and Botox is a prescription drug. Med spa ads usually focus on the treatment and the consult instead of the brand name. Check Google's current Healthcare and medicines policy before you run ads.",
  },
  {
    q: "Do I need a new website before SEO or ads?",
    a: `Not always a new one, but it has to work on a phone, explain each treatment and make booking a consult easy. Both SEO and ads send people there. Every plan with us includes the site. ${foundation.name} is ${usd(foundation.price)}/mo and comes with the site, your Google page, one inbox for every lead, and texts and emails that follow up for you. Just need the site? ${WEBSITE_ONLY.name} is ${usd(WEBSITE_ONLY.price)}/mo plus a one-time ${usd(BUILD_FEE)} build fee.`,
  },
  {
    q: "Can I do SEO and Google Ads at the same time?",
    a: `Yes, if the budget allows. Ads bring consults while SEO builds, and the searches that book from your ads show which treatment pages to write next. With us that's ${waitlist.name}, ${usd(waitlist.price)}/mo plus the ad spend Google bills you, month-to-month. It has everything in ${foundation.name}, SEO included.`,
  },
];

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": `${url}#article`,
  headline: "Med Spa SEO or Google Ads: Which Should You Do First?",
  description,
  url,
  datePublished: CHECKED_ISO,
  dateModified: CHECKED_ISO,
  image: `${SITE.url}/opengraph-image`,
  inLanguage: "en-US",
  articleSection: "Guides",
  author: founderRef(),
  publisher: { "@id": ORGANIZATION_ID },
  isPartOf: { "@id": WEBSITE_ID },
  mainEntityOfPage: { "@type": "WebPage", "@id": url },
  about: [
    { "@type": "Thing", name: "Search engine optimization for med spas" },
    { "@type": "Thing", name: "Google Ads for med spas" },
  ],
};

const listStyle = { margin: 0, paddingLeft: 22, display: "grid", gap: 10, fontSize: 16, lineHeight: 1.6, color: "var(--navy)", maxWidth: "70ch" } as const;
const cardStyle = { background: "#fff", border: "1px solid var(--border)", borderRadius: "var(--r-xl)", padding: "22px 24px" } as const;

export default function SeoVsAdsPage() {
  return (
    <>
      <JsonLd data={[articleSchema, breadcrumbSchema(crumbs), faqSchema(faqs)]} />
      <main>
        <PageHero
          tone="blue"
          eyebrow="Med spa marketing guide"
          title="Med Spa SEO or Google Ads: Which First?"
          subtitle="How each one brings in consults, what each one costs, and the order we suggest for most practices."
          crumbs={crumbs}
        />

        <section className="rg-svc-band" style={{ background: "#fff" }}>
          <div className="rg-container">
            <div style={{ maxWidth: 720 }}>
              <span className="rg-pill">Short answer</span>
              <h2 className="rg-display rg-svc-h2">Start With SEO, Add Ads for a Goal</h2>
              <p className="rg-svc-body">
                For most med spas, start with SEO and your Google Business Profile, then add Google Ads when you need consults
                sooner than SEO can bring them. Both send people to your website, so make sure it can book a consult first. Ads stop
                when the budget stops. The pages and profile that SEO builds stay up.
              </p>
              <p className="rg-svc-body" style={{ marginTop: 16 }}>
                Written by Derrick Tamez, founder of {SITE.name}. Google rules checked {CHECKED}.
              </p>
            </div>
          </div>
        </section>

        <section className="rg-svc-band" style={{ background: "var(--cream)" }}>
          <div className="rg-container">
            <div style={{ maxWidth: 720, marginBottom: 32 }}>
              <span className="rg-pill">Side by side</span>
              <h2 className="rg-display rg-svc-h2">How Do SEO and Google Ads Compare?</h2>
              <p className="rg-svc-body">
                Both put your practice in front of people searching on Google. They differ in how you pay, how fast they start and
                what happens when you stop.
              </p>
            </div>
            <div className="rg-compare" style={{ maxWidth: "none" }}>
              <table style={{ minWidth: 720 }}>
                <caption className="sr-only">Med spa SEO compared with Google Ads</caption>
                <thead>
                  <tr>
                    <th scope="col">Question</th>
                    <th scope="col">SEO and Google Business Profile</th>
                    <th scope="col">Google Ads</th>
                  </tr>
                </thead>
                <tbody>
                  {ROWS.map((r) => (
                    <tr key={r.q}>
                      <th scope="row">{r.q}</th>
                      <td style={{ textAlign: "left" }}>{r.seo}</td>
                      <td style={{ textAlign: "left" }}>{r.ads}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="rg-svc-band" style={{ background: "#fff" }}>
          <div className="rg-container">
            <div style={{ maxWidth: 720, marginBottom: 32 }}>
              <span className="rg-pill">Which fits you</span>
              <h2 className="rg-display rg-svc-h2">When Should a Med Spa Start With Each?</h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 16 }} className="svc-grid-responsive">
              <article style={cardStyle}>
                <h3 className="rg-display" style={{ fontSize: 26, color: "var(--navy)", margin: "0 0 12px" }}>Start with SEO when</h3>
                <ul style={listStyle}>
                  {SEO_FIRST.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                <p style={{ margin: "14px 0 0", fontSize: 15 }}>
                  <Link href="/med-spa-seo" className="rg-text-link">How our med spa SEO works</Link>
                </p>
              </article>
              <article style={cardStyle}>
                <h3 className="rg-display" style={{ fontSize: 26, color: "var(--navy)", margin: "0 0 12px" }}>Start with Google Ads when</h3>
                <ul style={listStyle}>
                  {ADS_FIRST.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                <p style={{ margin: "14px 0 0", fontSize: 15 }}>
                  <Link href="/med-spa-advertising" className="rg-text-link">How we run med spa ads</Link>
                </p>
              </article>
            </div>
            <p className="rg-svc-body" style={{ marginTop: 24 }}>
              Have the budget for both? Run them together. Ads bring consults while SEO builds, and the searches that book from your
              ads show which treatment pages to write next.
            </p>
          </div>
        </section>

        <section className="rg-svc-band" style={{ background: "var(--cream)" }}>
          <div className="rg-container">
            <div style={{ maxWidth: 720, marginBottom: 24 }}>
              <span className="rg-pill">The order we suggest</span>
              <h2 className="rg-display rg-svc-h2">What Order Works for Most Practices?</h2>
            </div>
            <ol style={{ ...listStyle, gap: 16 }}>
              {ORDER.map((s) => (
                <li key={s.title}>
                  <strong>{s.title}.</strong> {s.text}
                </li>
              ))}
            </ol>
            <p className="rg-svc-body" style={{ marginTop: 24 }}>
              The booking figure comes from{" "}
              <Link href="/research/texas-med-spa-website-report-2026" className="rg-text-link">The Texas Med Spa Website Report 2026</Link>.
              To see whether Google and AI tools can read your site today, run{" "}
              <Link href="/scanrank" className="rg-text-link">ScanRank, our free AI readiness score for med spas</Link>. For the profile
              itself, see <Link href="/services/google-business-profile" className="rg-text-link">Google Business Profile optimization</Link>.
            </p>
          </div>
        </section>

        <section className="rg-svc-band" style={{ background: "#fff" }}>
          <div className="rg-container">
            <div style={{ maxWidth: 720, marginBottom: 32 }}>
              <span className="rg-pill">Cost</span>
              <h2 className="rg-display rg-svc-h2">What Does Each Path Cost?</h2>
              <p className="rg-svc-body">
                Google Ads has two costs: the ad spend you pay Google, and the fee to run it. You choose an average daily budget.
                Google&apos;s help pages say a campaign can spend up to twice that on a given day, and no more than 30.4 times it in a
                month for most campaigns. With us, SEO is in every plan, and everything is month-to-month.
              </p>
            </div>
            <div className="rg-compare">
              <table>
                <caption className="sr-only">Monthly cost of each path with {SITE.name}</caption>
                <thead>
                  <tr>
                    <th scope="col">Path</th>
                    <th scope="col">Plan</th>
                    <th scope="col">Per month</th>
                    <th scope="col">What it covers</th>
                  </tr>
                </thead>
                <tbody>
                  {PATHS.map((p) => (
                    <tr key={p.name}>
                      <th scope="row">{p.name}</th>
                      <td>{p.plan}</td>
                      <td>{p.total}</td>
                      <td style={{ textAlign: "left" }}>{p.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="rg-svc-body" style={{ marginTop: 24 }}>
              Every price is on <Link href="/pricing" className="rg-text-link">our pricing page</Link>. For more on ad budgets, read{" "}
              <Link href="/blog/how-much-do-google-ads-cost-rio-grande-valley" className="rg-text-link">how much Google Ads cost</Link>. For the
              full picture, see{" "}
              <Link href="/blog/how-much-does-medspa-marketing-cost" className="rg-text-link">how much medspa marketing costs</Link>.
            </p>
          </div>
        </section>

        <section className="rg-svc-band" style={{ background: "var(--cream)" }}>
          <div className="rg-container">
            <div style={{ textAlign: "center", marginBottom: 32 }}>
              <span className="rg-pill">FAQ</span>
              <h2 className="rg-display rg-svc-h2">SEO or Google Ads: Questions</h2>
            </div>
            <FaqAccordion items={faqs} />
          </div>
        </section>

        <section className="rg-svc-band" style={{ background: "#fff" }}>
          <div className="rg-container">
            <div style={{ maxWidth: 720, marginBottom: 24 }}>
              <span className="rg-pill">Sources</span>
              <h2 className="rg-display rg-svc-h2">Where the Google Rules Come From</h2>
              <p className="rg-svc-body">Every Google rule on this page comes from these public pages, read {CHECKED}. Policies change, so check them before you run ads.</p>
            </div>
            <ul style={{ ...listStyle, gap: 8, fontSize: 15, maxWidth: "80ch" }}>
              {SOURCES.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="rg-text-link">{s.label}</a>
                </li>
              ))}
            </ul>
            <p className="rg-svc-body" style={{ marginTop: 24 }}>
              More for med spas: <Link href="/medspa-marketing" className="rg-text-link">medspa marketing</Link>.
            </p>
          </div>
        </section>

        <InnerCTA
          heading="Not Sure Where to Start?"
          text="Book fifteen minutes. We'll look at your site and your Google profile and tell you honestly whether SEO, ads or both make sense now."
        />
      </main>
    </>
  );
}
