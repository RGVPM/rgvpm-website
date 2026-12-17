import type { Metadata } from "next";
import Link from "next/link";

import BrandMark from "@/components/BrandMark";
import FaqAccordion from "@/components/FaqAccordion";
import JsonLd from "@/components/JsonLd";
import GrowthPlanFlow from "@/components/growth-plan/GrowthPlanFlow";
import { DEFAULT_OG_IMAGE, SITE, canonical, faqSchema } from "@/lib/site";

import "./growth-plan.css";

const PATH = "/growth-plan";
const TITLE = "Free Growth Plan Call for Med Spas";
const DESCRIPTION =
  "See a new homepage for your practice before you pay anything, plus a 90-day plan to get found, get chosen and get booked. Free 30-minute call for med spa owners.";

/**
 * Landing page for Meta ads (generic brand ads, "Learn More" button). The ads
 * build awareness; this page qualifies the visitor and books the call.
 *
 * Runs without the site nav and footer: the `.lp-root` wrapper triggers the
 * chrome-suppression rules in globals.css, the same way /website-offer does.
 * Deliberately left out of app/sitemap.ts (ads-only), but not noindexed.
 *
 * Copy rules: no prices, no stats or testimonials we can't back up, never
 * call the product a CRM, and never name the founders' former employer.
 */
export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: canonical(PATH) },
  openGraph: {
    type: "website",
    url: canonical(PATH),
    siteName: SITE.name,
    title: `${TITLE} | ${SITE.name}`,
    description: DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | ${SITE.name}`,
    description: DESCRIPTION,
    images: [DEFAULT_OG_IMAGE.url],
  },
};

const FAQS = [
  {
    q: "What happens on the call?",
    a: "It's 30 minutes with our team. Before the call we build a new homepage for your practice, so you see it live, not a mockup of someone else's site. Then we walk through a 90-day plan to help you get found, get chosen and get booked, and answer your questions.",
  },
  {
    q: "Is it really free?",
    a: "Yes. The call and the homepage preview cost nothing, and you don't need a card to book. If it's not a fit, you don't owe us anything.",
  },
  {
    q: "Do I have to switch my booking software?",
    a: "No. Keep the booking and patient software you already use. We connect your new site to it so patients book the way they do today.",
  },
  {
    q: "Am I locked into a contract?",
    a: "No. Everything we do is month to month. You own your website, your domain and your accounts, so nothing is held hostage if you ever leave.",
  },
  {
    q: "Who builds it?",
    a: "Our team at RGV Performance Marketing, led by Derrick and Kelsey Tamez. They each spent five years inside med spa software, working with practices on sales, training and growth, before starting the agency.",
  },
];

const PLAN = [
  {
    n: "01",
    title: "Get found",
    text: "Show up when people nearby search for the treatments you offer, on Google, Maps and AI answers.",
  },
  {
    n: "02",
    title: "Get chosen",
    text: "A homepage that looks as good as your results and makes the next step obvious.",
  },
  {
    n: "03",
    title: "Get booked",
    text: "Fast follow-up on every call, text and form, so interested patients turn into consults.",
  },
];

export default function GrowthPlanPage() {
  return (
    <div className="lp-root gp-root">
      <JsonLd data={faqSchema(FAQS)} />

      <header className="gp-top">
        <div className="rg-container gp-top-inner">
          <Link href="/" aria-label={`${SITE.name} home`}>
            <BrandMark size={42} priority />
          </Link>
        </div>
      </header>

      <main id="main">
        <section className="gp-hero">
          <div className="rg-container gp-hero-grid">
            <div className="gp-hero-copy">
              <p className="gp-eyebrow gp-mono">For med spa owners</p>
              <h1 className="rg-display gp-h1">
                More booked consults. <span>A fuller book.</span>
              </h1>
              <p className="gp-sub">See a new homepage for your practice before you pay anything.</p>
              <ul className="gp-proof">
                <li>Month to month. No long contract.</li>
                <li>You own your site and accounts.</li>
                <li>Built by Derrick and Kelsey, who each spent 5 years in med spa software.</li>
              </ul>
            </div>
            <GrowthPlanFlow />
          </div>
        </section>

        <section className="gp-band">
          <div className="rg-container">
            <p className="gp-mono gp-band-kicker">On your free 30-minute call</p>
            <h2 className="rg-display gp-h2">Your new homepage, plus a 90-day plan</h2>
            <p className="gp-band-lead">
              We build a homepage for your practice before we meet. On the call you see it live and get a plan for the
              next 90 days.
            </p>
            <ol className="gp-plan">
              {PLAN.map((p) => (
                <li key={p.n}>
                  <span className="gp-plan-n gp-mono">{p.n}</span>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </li>
              ))}
            </ol>
            <a href="#gp-survey" className="gp-btn gp-band-cta">
              See if you qualify <span aria-hidden="true">→</span>
            </a>
          </div>
        </section>

        <section className="gp-faq" id="faq">
          <div className="rg-container">
            <h2 className="rg-display gp-h2 gp-center">Questions owners ask</h2>
            <FaqAccordion items={FAQS} />
          </div>
        </section>
      </main>

      <footer className="gp-foot">
        <div className="rg-container gp-foot-inner">
          <p>
            © 2026 {SITE.name}. AI &amp; marketing for med spas and aesthetic practices.
          </p>
          <nav aria-label="Legal">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
