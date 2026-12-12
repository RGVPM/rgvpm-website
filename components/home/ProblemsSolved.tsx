import Link from "next/link";
import { Section } from "@/components/home/Primitives";
import { SITE } from "@/lib/site";

/**
 * "The busywork, handled": AI sold as the fix for a problem the owner
 * already has, not as a product. Heading and CTA on the left (sticky on
 * desktop), four numbered rows on the right: the problem, then the fix
 * with a check. AI only comes up once, under the heading, as the how.
 *
 * Every fix here maps to something in the plans (lead inbox and follow-up,
 * reminders, review requests, the after-hours website assistant). No
 * outcome numbers: there are no verified stats for these yet.
 */
const PROBLEMS = [
  {
    problem: "Leads go cold before anyone replies.",
    fix: "Every form, text and DM gets a reply in seconds, day or night, and lands in one inbox.",
  },
  {
    problem: "Clients forget to come back.",
    fix: "Friendly reminders and rebooking texts go out on their own, with a link straight to your calendar.",
  },
  {
    problem: "Reviews only show up when someone is upset.",
    fix: "Happy clients get a review request after every visit, so they speak up too.",
  },
  {
    problem: "Questions pile up after you close.",
    fix: "Your website answers the common ones after hours and books the appointment for you.",
  },
];

export default function ProblemsSolved() {
  return (
    <Section id="busywork" background="var(--cream)" labelledBy="busywork-heading">
      <div className="rg-container rg-pro-split">
        <div className="rg-pro-split-aside">
          <p className="rg-pro-eyebrow">Less busywork</p>
          <h2 id="busywork-heading" className="rg-pro-h2">
            The busywork, handled. <span className="rg-pro-dim">You stay with your clients.</span>
          </h2>
          <p className="rg-pro-sub">
            Most of what slips through the cracks is the same few jobs. We set them up to run on
            their own, then keep an eye on them for you.
          </p>
          <p className="rg-pro-note">
            Behind the scenes it&rsquo;s AI and automation we build and run for you. You
            don&rsquo;t have to learn any of it.
          </p>
          <div className="rg-pro-actions rg-pro-actions--start">
            <a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer" className="rg-btn rg-pro-cta">
              Book with us! <span aria-hidden="true">→</span>
            </a>
            <Link href="/services/ai-implementation" className="rg-pro-link">
              How we use AI <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <ol className="rg-pro-rows">
          {PROBLEMS.map((p, i) => (
            <li key={p.problem} className="rg-pro-row rg-reveal">
              <span className="rg-pro-num">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="rg-pro-h3">{p.problem}</h3>
                <p className="rg-pro-fix">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M5 12.5l4.2 4.2L19 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span>
                    <span className="sr-only">We handle it: </span>
                    {p.fix}
                  </span>
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
