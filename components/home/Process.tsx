import { Section } from "@/components/home/Primitives";

/**
 * The system pitch: one team instead of a pile of vendors, told as three
 * short promises (get found, get booked, get your time back). The steps
 * follow the plans' jobs without naming plans or prices; pricing lives on
 * /pricing only. Copy is kept to short, plain words on purpose.
 *
 * The rail is a plain rule with three markers, no scroll listener, no JS.
 * Under 900px the steps stack and the rail turns vertical (globals.css,
 * `.rg-steps`).
 */
const STEPS = [
  {
    num: "01",
    title: "Get Found",
    text: "A website that books, a strong Google page, and a reel every week. People nearby find you first.",
  },
  {
    num: "02",
    title: "Get Booked",
    text: "Ads that bring in new patients. We text every lead until they book.",
  },
  {
    num: "03",
    title: "Get Your Time Back",
    text: "We post for you, answer your DMs, and check in every 2 weeks. You just do the treatments.",
  },
];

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
            Get Found. Get Booked.
            <span style={{ color: "var(--blue)" }}> Get Your Time Back.</span>
          </h2>
          <p style={{ fontSize: 17, lineHeight: 1.7, color: "var(--muted)", margin: 0, maxWidth: "40ch" }}>
            Most med spas hire a web person, an ads person and a social person. They never talk, so
            leads slip away. We do it all as one team.
          </p>
        </div>

        <ol className="rg-steps">
          {STEPS.map((s) => (
            <li key={s.num} className="rg-step rg-reveal">
              <span className="rg-step-marker rg-display" aria-hidden="true">
                {s.num}
              </span>
              <h3 className="rg-display" style={{ fontSize: "clamp(34px, 3.4vw, 48px)", lineHeight: 1, color: "var(--navy)", margin: "0 0 var(--s3)" }}>
                {s.title}
              </h3>
              <p style={{ fontSize: 17, lineHeight: 1.6, color: "var(--muted)", margin: 0, maxWidth: "32ch" }}>
                {s.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
