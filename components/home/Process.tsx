import { Section } from "@/components/home/Primitives";

/**
 * "New website in 8 to 10 days" as three steps on a hairline rail: each
 * step sits under its own rule, with a short navy segment marking the
 * start. Plain CSS, no JS. Under 900px the steps stack (`.rg-pro-steps`).
 */
const STEPS = [
  {
    num: "01",
    days: "Days 1 to 2",
    title: "Kickoff",
    text: "A short call to learn your business. Then we gather your photos, services, and anything else the site needs.",
  },
  {
    num: "02",
    days: "Days 3 to 7",
    title: "Design & Build",
    text: "We design the pages, write the copy, and build the whole site mobile-first. You see it before it goes anywhere.",
  },
  {
    num: "03",
    days: "Days 8 to 10",
    title: "Launch",
    text: "One round of revisions, final polish, and your site goes live. After that we keep it updated and growing.",
  },
];

export default function Process() {
  return (
    <Section id="how-it-works" background="#fff" labelledBy="process-heading">
      <div className="rg-container">
        <header className="rg-pro-head rg-reveal">
          <div>
            <p className="rg-pro-eyebrow">How it works</p>
            <h2 id="process-heading" className="rg-pro-h2">
              A new website in as little as 8 to 10 days.
            </h2>
          </div>
          <p className="rg-pro-sub">
            No six-month onboarding. We design it, build it, and launch it fast, then keep it working
            for you.
          </p>
        </header>

        <ol className="rg-pro-steps">
          {STEPS.map((s) => (
            <li key={s.num} className="rg-pro-step rg-reveal">
              <p className="rg-pro-step-meta">
                <span>{s.num}</span>
                <span>{s.days}</span>
              </p>
              <h3 className="rg-pro-h3">{s.title}</h3>
              <p className="rg-pro-cell-text">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
