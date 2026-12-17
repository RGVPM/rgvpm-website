import Link from "next/link";
import { Button, Label, Lede, Section, SectionHeading } from "@/components/home/Primitives";
import { PLANS, PLANS_WITH_AD_SPEND, WEBSITE_ONLY, BUILD_FEE, SITE, usd } from "@/lib/site";

/**
 * The three plans at a glance: each plan's one job, its price and its
 * tagline, so a visitor sees the offer before they reach /pricing. Every
 * number comes from PLANS / WEBSITE_ONLY in lib/site.ts, so this can't drift
 * from the pricing page. Full feature lists stay on /pricing.
 *
 * Desktop: 3 columns. Stacks under 900px (globals.css, `.rg-home-plans`).
 */
export default function HomePlans() {
  return (
    <Section id="plans" background="var(--cream)" labelledBy="plans-heading">
      <div className="rg-container">
        <div className="rg-reveal">
          <Label>Plans</Label>
          <SectionHeading id="plans-heading">
            Three Plans. Each One Has One Job.
            <br />
            <span style={{ color: "var(--blue)" }}>Month-to-Month, No Setup Fee.</span>
          </SectionHeading>
          <Lede>
            Start with the base, add ads when you&rsquo;re ready for new patients, or hand us all of
            your marketing.
          </Lede>
        </div>

        <ul className="rg-home-plans">
          {PLANS.map((p) => {
            const best = "bestValue" in p && p.bestValue;
            return (
              <li key={p.id} className={`rg-home-plan rg-reveal${best ? " rg-home-plan--best" : ""}`}>
                <div className="rg-home-plan-top">
                  <span className="rg-home-plan-job">{p.job}</span>
                  {best && <span className="rg-home-plan-badge">Best value</span>}
                </div>
                <h3 className="rg-display rg-home-plan-name">{p.name}</h3>
                <p className="rg-home-plan-price">
                  <strong>{usd(p.price)}</strong>
                  <span>/mo{PLANS_WITH_AD_SPEND.includes(p.id) ? " + ad spend" : ""}</span>
                </p>
                <p className="rg-home-plan-tagline">{p.tagline}</p>
              </li>
            );
          })}
        </ul>

        <div className="rg-problems-foot rg-reveal">
          <p style={{ fontSize: 15, lineHeight: 1.6, color: "var(--muted)", margin: 0, maxWidth: "52ch" }}>
            Just need a website? {WEBSITE_ONLY.name} is {usd(WEBSITE_ONLY.price)}/mo plus a one-time{" "}
            {usd(BUILD_FEE)} build fee.
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: "var(--s5)", flexWrap: "wrap" }}>
            <Button href={SITE.bookingUrl}>
              Book with us! <span aria-hidden="true">→</span>
            </Button>
            <Link href="/pricing" className="rg-text-link">
              Compare every plan
            </Link>
          </div>
        </div>
      </div>
    </Section>
  );
}
