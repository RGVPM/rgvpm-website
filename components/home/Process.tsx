import { Section } from "@/components/home/Primitives";

/**
 * The system pitch: one connected system instead of a pile of vendors,
 * told as the three jobs it does (get found, fill the calendar, take it off
 * your plate). The stages follow the plans' jobs without naming plans or
 * prices; pricing lives on /pricing only.
 *
 * The rail is a plain rule with three markers, no scroll listener, no JS.
 * Under 900px the steps stack and the rail turns vertical (globals.css,
 * `.rg-steps`).
 */
const STEPS = [
  {
    num: "01",
    stage: "The base",
    title: "Get Found",
    text: "A website built to book consults, your Google profile and local SEO, and a reel a week from your phone videos, all connected to the systems you already use.",
  },
  {
    num: "02",
    stage: "New patients",
    title: "Fill the Calendar",
    text: "Facebook, Instagram and Google ads, fresh every month, and follow-up with every lead until they book. You see which ads brought in paying patients.",
  },
  {
    num: "03",
    stage: "Hands off",
    title: "Take It Off Your Plate",
    text: "We plan and post your social media, answer messages during business hours, and meet with you every 2 weeks to plan what’s next.",
  },
];

const mono = "var(--font-dm-mono), ui-monospace, monospace";

export default function Process() {
  return (
    <Section id="how-it-works" background="#fff" labelledBy="process-heading">
      <div className="rg-container">
        <div className="rg-process-head rg-reveal">
          <h2
            id="process-heading"
            className="rg-display"
            style={{ fontSize: "var(--fs-h2)", color: "var(--navy)", margin: 0 }}
          >
            One System, Not a Pile of Vendors.
            <span style={{ color: "var(--blue)" }}> Built to Keep Your Book Full.</span>
          </h2>
          <p style={{ fontSize: 17, lineHeight: 1.7, color: "var(--muted)", margin: 0, maxWidth: "40ch" }}>
            Most med spas have a web person, an ads person and a social freelancer who never talk.
            Leads fall through the gaps. We run it as one system, so everyone who finds you has a
            clear path to booking.
          </p>
        </div>

        <ol className="rg-steps">
          {STEPS.map((s) => (
            <li key={s.num} className="rg-step rg-reveal">
              <span className="rg-step-marker rg-display" aria-hidden="true">
                {s.num}
              </span>
              <p style={{ fontFamily: mono, fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--blue-ink)", margin: 0 }}>
                {s.stage}
              </p>
              <h3 className="rg-display" style={{ fontSize: "clamp(28px, 2.6vw, 36px)", color: "var(--navy)", margin: "var(--s2) 0 var(--s3)" }}>
                {s.title}
              </h3>
              <p style={{ fontSize: 15.5, lineHeight: 1.7, color: "var(--muted)", margin: 0, maxWidth: "36ch" }}>
                {s.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
