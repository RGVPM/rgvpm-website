import Link from "next/link";
import MobileMore from "@/components/MobileMore";
import PlanRow from "@/components/PlanRow";
import { BUILD_FEE, STRIPE_LINKS, PLANS, PLANS_WITH_AD_SPEND, PLAN_DIFFERENCE, SITE, UPGRADE_LINE, WEBSITE_ONLY, plan, usd, type PlanId } from "@/lib/site";

const BOOKING = SITE.bookingUrl;

/** Short names for the phone-only jump chips above the swipe row. */
const CHIP_NAME: Record<PlanId, string> = { foundation: "Foundation", waitlist: "Waitlist", department: "Marketing Dept" };

/**
 * Three plans, each with one job, plus a small Website only line. Every price
 * comes from PLANS / WEBSITE_ONLY in lib/site.ts, so nothing here can drift.
 */
const money = usd;

/** "$397" + "/mo" -> "about $13 a day", so the monthly number feels as small as it is. */
const perDay = (n: number) => `About $${Math.round((n * 12) / 365)} a day`;

/* ----------------------------- shared card ----------------------------- */

interface CardProps {
  /** DOM id the phone chips jump to. */
  id: string;
  tier: string;
  name: string;
  description: string;
  price: number;
  priceNote: string;
  features: readonly string[];
  /** "What you do:" line under the features. */
  youDo: string;
  ctaLabel: string;
  ctaHref: string;
  /** Marks the Best value card (navy card + ribbon). */
  best?: boolean;
}

/** One plan card. Styles live in globals.css (`.rg-plan*`). */
function Card({ id, tier, name, description, price, priceNote, features, youDo, ctaLabel, ctaHref, best }: CardProps) {
  return (
    <div id={id} tabIndex={-1} className={`rg-plan${best ? " rg-plan--hl rg-plan--best" : ""}`}>
      {best && <span className="rg-plan-ribbon">Best value</span>}
      <span className="rg-pill">{tier}</span>
      <h3 className="rg-display rg-plan-name">{name}</h3>
      <p className="rg-plan-desc">{description}</p>

      <div className="rg-plan-price">
        <span className="rg-display rg-plan-num">{money(price)}</span>
        <span className="rg-plan-suffix">/mo</span>
      </div>
      <p className="rg-plan-daily">{perDay(price)}</p>
      <p className="rg-plan-note">{priceNote}</p>

      {/* Always open on desktop; on phones it sits under the CTA behind "See what's included". */}
      <MobileMore id={`${id}-features`} label="See what’s included" openLabel="Hide details" className="rg-plan-more">
        <ul className="rg-plan-list">
          {features.map((f) => (
            <li key={f}>
              <span className="rg-plan-check" aria-hidden="true">✓</span>
              {f}
            </li>
          ))}
        </ul>
      </MobileMore>

      <p className="rg-plan-youdo">
        <strong>What you do:</strong> {youDo}
      </p>

      <a
        href={ctaHref}
        {...(ctaHref.startsWith("/") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
        className="rg-btn rg-plan-cta"
      >
        {ctaLabel}
      </a>
    </div>
  );
}

function SectionHead({ pill, title, text }: { pill: string; title: string; text: string }) {
  return (
    <div className="rg-plan-head rg-reveal">
      <span className="rg-pill">{pill}</span>
      <h2 className="rg-display rg-svc-h2">{title}</h2>
      <p>{text}</p>
    </div>
  );
}

/* --------------------------- plan comparison --------------------------- */

type Cell = string | { t: string; hl: true };

function PlanCompare() {
  const [foundation, waitlist, department] = [plan("foundation"), plan("waitlist"), plan("department")];
  const rows: { label: string; cells: Cell[] }[] = [
    { label: "The job", cells: [foundation.job, waitlist.job, department.job] },
    { label: "Website", cells: ["✓", "✓", "✓"] },
    { label: "Google page", cells: ["✓", "✓", "✓"] },
    { label: "CRM & EMR support", cells: ["✓", "✓", "✓"] },
    { label: "Lead follow-up", cells: ["✓", { t: "Until they book", hl: true }, { t: "Until they book", hl: true }] },
    { label: "Reels from your videos", cells: ["1 a week", "1 a week", "1 a week"] },
    { label: "Ads", cells: ["—", "Facebook & Instagram, or Google", "Facebook, Instagram & Google"] },
    { label: "New ads every month", cells: ["—", "✓", "✓"] },
    { label: "Which ads booked patients", cells: ["—", "Monthly report", "Monthly report"] },
    { label: "Google AND Facebook ads", cells: ["—", "—", "✓"] },
    { label: "Social media management", cells: ["—", "—", { t: "We plan, post and reply", hl: true }] },
    { label: "Strategy calls", cells: ["—", "—", { t: "Every 2 weeks", hl: true }] },
    { label: "What you do", cells: [foundation.youDo, waitlist.youDo, { t: department.youDo, hl: true }] },
  ];

  const renderCell = (c: Cell) => {
    if (typeof c === "object") return <strong style={{ color: "var(--blue-ink)" }}>{c.t}</strong>;
    if (c === "—") return <span style={{ color: "var(--muted)" }}>—</span>;
    if (c === "✓") return <span className="rg-plan-check" aria-label="Included">✓</span>;
    return <span>{c}</span>;
  };

  return (
    <>
      {/* A wall of rows on a phone, so it starts closed there; always open on desktop. */}
      <MobileMore id="plan-compare" label="Compare every feature" className="rg-compare-more">
        <div className="rg-compare">
          <table>
            <thead>
              <tr>
                <th scope="col">Compare plans</th>
                {PLANS.map((p) => (
                  <th key={p.id} scope="col">
                    {p.name} · {money(p.price)}/mo
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  {row.cells.map((c, j) => (
                    <td key={j}>{renderCell(c)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </MobileMore>
      <p className="rg-plan-fine">
        {PLAN_DIFFERENCE} {UPGRADE_LINE}
      </p>
    </>
  );
}

/* ------------------------------- main --------------------------------- */

export default function PricingPlans() {
  const department = plan("department");
  return (
    <section className="rg-svc-band rg-pricing-band" style={{ background: "#fff" }}>
      {/* Desktop: the "vs one hire" box, then the plans. Phones flip that with CSS
          order (.rg-pricing) so the plans come first; the markup is not duplicated. */}
      <div className="rg-container">
        <div className="rg-pricing">
          <div className="rg-pricing-vs">
            <div className="rg-vs rg-reveal" aria-label={`What one marketing hire costs, compared with ${department.name}`}>
              <div className="rg-vs-side">
                <p className="rg-vs-kicker">Hire one marketing person</p>
                <p className="rg-display rg-vs-num rg-vs-num--old">$6,560<span>/mo</span></p>
                <p className="rg-vs-text">
                  Median salary alone, before taxes, benefits and software. And it&rsquo;s one person
                  wearing one or two hats.
                </p>
              </div>
              <span className="rg-vs-badge rg-display" aria-hidden="true">vs</span>
              <div className="rg-vs-side rg-vs-side--us">
                <p className="rg-vs-kicker">{department.name}</p>
                <p className="rg-display rg-vs-num">{money(department.price)}<span>/mo</span></p>
                <p className="rg-vs-text">
                  A whole team: your website, Google page, lead follow-up, reels, ads and social media.
                  No payroll, no contract, no setup fee. Ad spend is extra.
                </p>
              </div>
            </div>
            <p className="rg-vs-source">
              Salary: U.S. median pay for marketing specialists, $78,760 a year (Bureau of Labor Statistics, May 2025).
            </p>
          </div>

          <div className="rg-pricing-plans">
            <SectionHead
              pill="Pricing"
              title="Three Plans. Pick the Job You Want Done."
              text="Each plan does one job. Every plan is month-to-month, with no contracts and no setup fees."
            />
            <PlanRow chips={PLANS.map((p) => ({ id: `plan-${p.id}`, label: CHIP_NAME[p.id], price: money(p.price) }))}>
              {PLANS.map((p, i) => (
                <Card
                  key={p.id}
                  id={`plan-${p.id}`}
                  tier={`Plan ${i + 1} · ${p.job}`}
                  name={p.name}
                  description={p.tagline}
                  price={p.price}
                  priceNote={`${PLANS_WITH_AD_SPEND.includes(p.id) ? "+ ad spend · " : ""}No setup fee · month-to-month`}
                  features={p.features}
                  youDo={p.youDo}
                  best={"bestValue" in p && p.bestValue}
                  // The Foundation checks out on its own; the ad plans start on a call.
                  ctaLabel={p.id === "foundation" ? "Get started" : "Book a free call"}
                  ctaHref={p.id === "foundation" ? STRIPE_LINKS.foundation : BOOKING}
                />
              ))}
            </PlanRow>

            <p className="rg-plan-solo">
              Just need a website?{" "}
              <a href="/api/checkout?plan=site" className="rg-text-link">
                {WEBSITE_ONLY.name}, {money(WEBSITE_ONLY.price)}/mo
              </a>
              <small>+ {money(BUILD_FEE)} one-time build fee · month-to-month</small>
            </p>
          </div>
        </div>

        <PlanCompare />

        <p className="rg-plan-fine" style={{ marginTop: "var(--s7)" }}>
          Ad spend is billed by Google and Meta directly. Already a client? Nothing changes. Your plan and price stay
          the same. Want to see what we do?{" "}
          <Link href="/services" className="rg-text-link">
            Browse our services
          </Link>{" "}
          or{" "}
          <a href={BOOKING} target="_blank" rel="noopener noreferrer" className="rg-text-link">
            book a free call
          </a>
          .
        </p>
      </div>
    </section>
  );
}
