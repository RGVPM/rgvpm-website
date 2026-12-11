import { Instrument_Sans } from "next/font/google";
import HeroShowcase from "@/components/home/HeroShowcase";
import { SITE } from "@/lib/site";

// Headline face: a tight, heavy grotesk in place of Bebas, so the hero reads
// like a product company rather than a local shop. Self-hosted by next/font
// and loaded on the homepage only.
const display = Instrument_Sans({ weight: "600", subsets: ["latin"], display: "swap" });

/**
 * Homepage hero.
 *
 * Server component by design: nothing here needs state, so no client JS
 * ships for the hero and the headline is the LCP text in the initial HTML.
 * Every animation is CSS (`hero-animate`, `.rg-pro*`, `.rg-show*` in
 * globals.css) and touches only transform / opacity, so none of it can
 * shift layout.
 *
 * Centered message over a large showcase of real client sites (browser and
 * phone, see HeroShowcase). Deliberately plain: cream canvas, navy type,
 * bright blue only on the main button, no glows, grain or sparkles.
 */

export default function HomeHero() {
  const proof = [
    "150+ businesses served",
    "Live in 8 to 10 days",
    "No long-term contracts",
  ];

  return (
    <section aria-labelledby="hero-heading" className="rg-pro">
      <div className="rg-container">
        <div className="rg-pro-msg">
          <h1 id="hero-heading" className={`rg-pro-title ${display.className}`}>
            <span className="hero-animate" style={{ display: "block", animationDelay: "0.05s" }}>
              Your competitor isn&rsquo;t better.
            </span>
            <span className="hero-animate" style={{ display: "block", animationDelay: "0.13s" }}>
              They just show up first.
            </span>
          </h1>

          <p className="hero-animate rg-pro-lede" style={{ animationDelay: "0.22s" }}>
            Your website, Google, ads and follow-up, run by one team. More people find you,
            more of them book, and you get your evenings back.
          </p>

          <div className="hero-animate rg-pro-actions" style={{ animationDelay: "0.3s" }}>
            {/*
              Primary CTA goes to the discovery-call booking flow, the
              strongest conversion destination currently live.
            */}
            <a
              href={SITE.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rg-btn rg-pro-cta"
            >
              Book with us!{" "}
              <span aria-hidden="true">→</span>
            </a>
            <a href="/pricing" className="rg-pro-ghost">
              See plans and pricing
            </a>
          </div>

          <ul className="hero-animate rg-pro-proof" style={{ animationDelay: "0.38s" }}>
            {proof.map((item) => (
              <li key={item}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M5 12.5l4.2 4.2L19 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="rg-pro-visual">
          <HeroShowcase />
        </div>
      </div>
    </section>
  );
}
