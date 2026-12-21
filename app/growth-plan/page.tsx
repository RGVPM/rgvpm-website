import type { Metadata } from "next";
import Link from "next/link";

import BrandMark from "@/components/BrandMark";
import FaqAccordion from "@/components/FaqAccordion";
import JsonLd from "@/components/JsonLd";
import GrowthPlanFlow from "@/components/growth-plan/GrowthPlanFlow";
import PlanPickButton from "@/components/growth-plan/PlanPickButton";
import { DEFAULT_OG_IMAGE, PLANS, SITE, canonical, faqSchema } from "@/lib/site";

import "./growth-plan.css";

const PATH = "/growth-plan";
const TITLE = "Free 30-Minute Call: A Marketing System for Your Practice";
const DESCRIPTION =
  "One marketing system for aesthetic practices: we build it and run it. See the three plans, answer a few quick questions and book a free 30-minute call.";

/**
 * Landing page for the Meta "sell the system" ads. Flow (Derrick, 2026-12-17):
 * ad -> this page -> the 3 plans (no prices) -> short pre-call form -> book.
 *
 * Runs without the site nav and footer: the `.lp-root` wrapper triggers the
 * chrome-suppression rules in globals.css. Deliberately left out of
 * app/sitemap.ts (ads-only), but not noindexed.
 *
 * Copy rules: no prices anywhere on this page (PLANS is used for names,
 * jobs and features only), no stats, results or testimonials we can't back
 * up, no credential or years-of-experience lines, never call the product a
 * CRM, and no "med spa" in the big headline.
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
    a: "It's 30 minutes with our team. We look at how your practice gets patients today, talk about what's working and what isn't, and help you pick the plan that fits. We'll come to the call with ideas for your practice.",
  },
  {
    q: "Is it really free?",
    a: "Yes. No card needed. If it's not a fit, you don't owe us anything.",
  },
  {
    q: "Do I have to pick a plan now?",
    a: "No. Pick the one that sounds closest, or \"Not sure yet.\" We'll help you choose on the call. Every plan is month-to-month, with no contracts.",
  },
  {
    q: "Do you work outside Texas?",
    a: "Yes. We work with aesthetic practices across the US. Everything is done remotely.",
  },
];

const SYSTEM = [
  { n: "01", title: "Get seen", text: "We upgrade your website and Google Business Profile so more people nearby find you." },
  { n: "02", title: "Bring in leads", text: "Ads on Facebook, Instagram and Google put you in front of people ready to book." },
  { n: "03", title: "Follow up fast", text: "Automated texts and emails reach every lead right away and keep going until they book. No lead sits there." },
  { n: "04", title: "Know what works", text: "Monthly numbers on booked and showed appointments, so you see which ads brought in patients." },
];

const PAINS = [
  "Some weeks are full. Some weeks are empty.",
  "Leads reach out, then never book.",
  "Marketing waits until you have time. You never do.",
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
          <a href="#gp-form" className="gp-top-cta">
            Get my free call
          </a>
        </div>
      </header>

      <main id="main">
        {/* ── Hero ─────────────────────────────────────────────── */}
        <section className="gp-hero">
          <div className="rg-container gp-hero-grid">
            <div className="gp-hero-copy">
              <p className="gp-eyebrow gp-mono">For aesthetic practice owners</p>
              <h1 className="rg-display gp-h1">
                Build a waitlist, <span>not a wish list.</span>
              </h1>
              <p className="gp-sub">
                New patients find you, book on their own and show up, while you&apos;re busy with the one in your chair.
                We build that system, run it for you and show you which ads filled your calendar. It starts with a free
                growth call.
              </p>
              <a href="#gp-form" className="gp-btn gp-hero-cta">
                Get my free call <span aria-hidden="true">→</span>
              </a>
              <ul className="gp-proof">
                <li>Month-to-month</li>
                <li>Built for aesthetic practices</li>
                <li>Free 30-minute call</li>
              </ul>
            </div>

            <div className="gp-system" aria-labelledby="gp-system-title">
              <p className="gp-mono gp-system-kicker" id="gp-system-title">
                The system
              </p>
              <ol>
                {SYSTEM.map((s) => (
                  <li key={s.n}>
                    <span className="gp-mono gp-system-n">{s.n}</span>
                    <div>
                      <h2>{s.title}</h2>
                      <p>{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="gp-system-foot">You run your practice. We run the system.</p>
            </div>
          </div>
        </section>

        {/* ── Pain strip ───────────────────────────────────────── */}
        <section className="gp-pains" aria-labelledby="gp-pains-title">
          <div className="rg-container">
            <p className="gp-mono gp-pains-kicker" id="gp-pains-title">
              Sound familiar?
            </p>
            <ul className="gp-pain-list">
              {PAINS.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <p className="gp-pains-fix rg-display">One system fixes all three.</p>
          </div>
        </section>

        {/* ── Plans (no prices) ────────────────────────────────── */}
        <section className="gp-plans" id="plans" aria-labelledby="gp-plans-title">
          <div className="rg-container">
            <p className="gp-mono gp-kicker">Three plans</p>
            <h2 className="rg-display gp-h2" id="gp-plans-title">
              Pick the job you need done
            </h2>
            <p className="gp-lead">Each plan builds on the one before it. All of them are month-to-month.</p>
            <ul className="gp-plan-grid">
              {PLANS.map((p) => {
                const featured = p.id === "department";
                return (
                  <li key={p.id} className={`gp-plan-card${featured ? " is-featured" : ""}`}>
                    {featured && <span className="gp-badge gp-mono">Most complete</span>}
                    <p className="gp-mono gp-plan-job">Job: {p.job}</p>
                    <h3 className="gp-plan-name">{p.name}</h3>
                    <p className="gp-plan-tag">{p.tagline}</p>
                    <ul className="gp-feats">
                      {p.features.map((f) => (
                        <li key={f}>{f}</li>
                      ))}
                    </ul>
                    <p className="gp-youdo">
                      <span className="gp-mono">Your part</span> {p.youDo}
                    </p>
                    <PlanPickButton planId={p.id} planName={p.name} featured={featured} />
                  </li>
                );
              })}
            </ul>
            <p className="gp-plans-note">We&apos;ll help you pick the right plan on the call.</p>
          </div>
        </section>

        {/* ── Pre-call form ────────────────────────────────────── */}
        <section className="gp-book-sec" id="gp-form" aria-labelledby="gp-form-title">
          <div className="rg-container gp-book-grid">
            <div className="gp-book-copy">
              <p className="gp-mono gp-kicker">Free 30-minute call</p>
              <h2 className="rg-display gp-h2" id="gp-form-title">
                Book your free call
              </h2>
              <p className="gp-lead">
                A few quick questions so we come to the call with ideas for your practice. Takes about a minute.
              </p>
              <ol className="gp-steps">
                <li>
                  <span className="gp-mono">1</span> Answer a few questions
                </li>
                <li>
                  <span className="gp-mono">2</span> Pick a time that works
                </li>
                <li>
                  <span className="gp-mono">3</span> Book with us
                </li>
              </ol>
            </div>
            <GrowthPlanFlow />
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
          <p>© 2026 {SITE.name}. Marketing for med spas and aesthetic practices.</p>
          <nav aria-label="Legal">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
