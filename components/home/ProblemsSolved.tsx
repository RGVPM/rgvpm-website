import Link from "next/link";
import { Button, Label, Lede, Section, SectionHeading } from "@/components/home/Primitives";
import { SITE } from "@/lib/site";

/**
 * "Sound familiar?": the pains a med spa owner already feels, each with
 * the fix we deliver, in short plain words. Every fix maps to something in
 * the plans (Google profile + local SEO, ads with new creative monthly and
 * booked-patient reporting, lead follow-up until they book, a reel a week).
 * No outcome numbers: there are no verified stats for these yet.
 */
const PROBLEMS = [
  {
    problem: "People can’t find you on Google.",
    fix: "We fix your Google page and website, so you show up when someone nearby searches for a med spa.",
  },
  {
    problem: "You pay for ads but don’t know if they work.",
    fix: "We make new ads every month and show you which ones brought in paying patients.",
  },
  {
    problem: "People message you, then disappear.",
    fix: "We follow up with every lead by text until they book.",
  },
  {
    problem: "Your Instagram hasn’t moved in weeks.",
    fix: "You film a few videos on your phone. We turn them into a reel every week.",
  },
];

const mono = "var(--font-dm-mono), ui-monospace, monospace";

export default function ProblemsSolved() {
  return (
    <Section id="busywork" background="var(--cream)" labelledBy="busywork-heading">
      <div className="rg-container">
        <div className="rg-reveal">
          <Label>What we fix</Label>
          <SectionHeading id="busywork-heading">
            Sound Familiar?
            <br />
            <span style={{ color: "var(--blue)" }}>We Fix That.</span>
          </SectionHeading>
          <Lede>
            We hear these from med spa owners all the time. Here&rsquo;s what we do about each one.
          </Lede>
        </div>

        <ul className="rg-problems">
          {PROBLEMS.map((p, i) => (
            <li key={p.problem} className="rg-problem rg-reveal">
              <p style={{ fontFamily: mono, fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--blue-ink)", margin: 0 }}>
                Problem {String(i + 1).padStart(2, "0")}
              </p>
              <h3 style={{ fontSize: 21, fontWeight: 700, lineHeight: 1.3, color: "var(--navy)", margin: "10px 0 0" }}>
                {p.problem}
              </h3>
              <div className="rg-handled">
                <span className="rg-handled-check" aria-hidden="true">
                  ✓
                </span>
                <div>
                  <p style={{ fontFamily: mono, fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--blue-ink)", margin: 0 }}>
                    We fix it
                  </p>
                  <p style={{ fontSize: 15.5, lineHeight: 1.55, color: "var(--navy)", margin: "4px 0 0" }}>{p.fix}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="rg-problems-foot rg-reveal">
          <p style={{ fontSize: 15, lineHeight: 1.6, color: "var(--muted)", margin: 0, maxWidth: "52ch" }}>
            One team fixes all of it, with AI doing the busywork behind the scenes. You don&rsquo;t
            have to learn any of it.
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: "var(--s5)", flexWrap: "wrap" }}>
            <Button href={SITE.bookingUrl}>
              Book with us! <span aria-hidden="true">→</span>
            </Button>
            <Link href="/services/ai-implementation" className="rg-text-link">
              How we use AI
            </Link>
          </div>
        </div>
      </div>
    </Section>
  );
}
