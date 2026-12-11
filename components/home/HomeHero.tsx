import { Instrument_Serif } from "next/font/google";
import WorkStack from "@/components/home/WorkStack";
import { SITE } from "@/lib/site";

// Punchline face from the social graphics. Regular only (no italics), self-
// hosted by next/font and loaded on the homepage only.
const serif = Instrument_Serif({ weight: "400", subsets: ["latin"], display: "swap" });

/**
 * Homepage hero.
 *
 * Server component by design: nothing here needs state, so no client JS
 * ships for the hero and the headline is the LCP text in the initial HTML.
 * Every animation is CSS (`hero-animate`, `rg-phone*` in globals.css) and
 * touches only transform / opacity, so none of it can shift layout.
 *
 * Two columns: message left, real client sites right, collapsing to a
 * single stack at 1024px. The look is the social graphics' aesthetics
 * edition: a lux-blue to navy band with grain and a champagne hairline frame,
 * the punchline in champagne Instrument Serif, and bright blue kept for the
 * one button (`.rg-hero-lux` in globals.css).
 */

export default function HomeHero() {
  const proof = [
    "150+ businesses served",
    "Live in 8 to 10 days",
    "No long-term contracts",
  ];

  return (
    <section
      aria-labelledby="hero-heading"
      className="rg-hero-lux"
      style={{
        // The sticky nav is ~80px and overlays the hero, so the top padding
        // has to clear it plus breathing room; the bottom needs less.
        paddingTop: "clamp(120px, 14vh, 152px)",
        paddingBottom: "clamp(64px, 8vh, 96px)",
      }}
    >
      <div className="rg-lux-grain" aria-hidden="true" />
      <div className="rg-lux-frame" aria-hidden="true" />
      <div className="rg-container" style={{ position: "relative" }}>
        <div className="rg-hero-grid">
          {/* ── Message ─────────────────────────────────────────── */}
          <div className="rg-hero-msg">
            <p
              className="hero-animate rg-label"
              style={{ margin: "0 0 var(--s5)", animationDelay: "0s" }}
            >
              Harlingen, TX &middot; AI &amp; Marketing Agency
            </p>
            <h1
              id="hero-heading"
              className="rg-display"
              style={{
                fontSize: "var(--fs-hero)",
                color: "var(--cream)",
                margin: "0 0 var(--s5)",
                letterSpacing: "0.012em",
                lineHeight: 0.94,
              }}
            >
              <span className="hero-animate" style={{ display: "block", animationDelay: "0.05s" }}>
                Your Competitor
              </span>
              <span className="hero-animate" style={{ display: "block", animationDelay: "0.12s" }}>
                Isn&rsquo;t Better.
              </span>
              <span
                className={`hero-animate rg-lux-accent ${serif.className}`}
                style={{ animationDelay: "0.19s" }}
              >
                They just show up first.
              </span>
            </h1>

            <p
              className="hero-animate rg-hero-lede"
              style={{
                fontSize: 18,
                fontWeight: 400,
                color: "rgba(253,248,236,0.94)",
                lineHeight: 1.6,
                maxWidth: "44ch",
                margin: "0 0 var(--s6)",
                animationDelay: "0.27s",
              }}
            >
              Your website, Google, ads and follow-up, run by one team. More people find you,
              more of them book, and you get your evenings back.
            </p>

            <div
              className="hero-animate rg-hero-actions"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "var(--s5)",
                flexWrap: "wrap",
                marginBottom: "var(--s7)",
                animationDelay: "0.36s",
              }}
            >
              {/*
                Primary CTA goes to the discovery-call booking flow, the
                strongest conversion destination currently live.
              */}
              <a
                href={SITE.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rg-btn rg-hero-cta"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  background: "var(--blue)",
                  color: "#fff",
                  fontWeight: 700,
                  // Bright blue is reserved for this one action; white on
                  // the brand blue at 19px/700 passes as large text.
                  fontSize: 19,
                  lineHeight: 1,
                  padding: "19px 26px",
                  borderRadius: "var(--r-hero-sm)",
                  textDecoration: "none",
                  boxShadow: "0 16px 38px -14px rgba(11,140,235,0.75)",
                  transition:
                    "transform var(--t-fast) var(--ease), box-shadow var(--t-med) var(--ease)",
                }}
              >
                Book with us!{" "}
                <span aria-hidden="true" className="rg-hero-cta-arrow">
                  →
                </span>
              </a>

              <a href="/pricing" className="rg-hero-secondary">
                See plans and pricing
              </a>
            </div>

            <ul
              className="hero-animate rg-hero-proof"
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "8px 0",
                listStyle: "none",
                margin: 0,
                padding: 0,
                fontFamily: "var(--font-dm-mono), ui-monospace, monospace",
                fontSize: 11.5,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "rgba(253,248,236,0.82)",
                animationDelay: "0.44s",
              }}
            >
              {proof.map((item) => (
                <li key={item} className="rg-hero-proof-item">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* ── Real work ───────────────────────────────────────── */}
          <div className="rg-hero-visual">
            <WorkStack />
          </div>
        </div>
      </div>
    </section>
  );
}
