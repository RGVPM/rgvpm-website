import Link from "next/link";
import FreeTemplatePage, { templateMetadata } from "@/components/FreeTemplatePage";
import FreeTemplateGate from "@/components/FreeTemplateGate";
import CopyBlock from "@/components/CopyBlock";
import { getTemplate, templatePath } from "@/lib/freeTemplates";

const SLUG = "patient-faq-list" as const;
export const metadata = templateMetadata(SLUG);

interface Faq {
  q: string;
  include: string[];
  answer: string;
}

const GROUPS: { title: string; items: Faq[] }[] = [
  {
    title: "Before booking",
    items: [
      {
        q: "How much does [treatment] cost?",
        include: ["A real number or a range", "How you charge: per unit, per syringe, per area or per session", "What changes the price, and any member price"],
        answer:
          "[Treatment] at [Spa Name] starts at $[X] [per unit, per syringe or per session]. Most patients pay $[X to X] per visit, depending on [the area and how much product you need]. Members save $[X]. You'll get an exact price at your consult before anything is done.",
      },
      {
        q: "Do I need a consultation first?",
        include: ["Yes or no, in the first word", "If it's free or paid, and how long it takes", "If treatment can happen the same day"],
        answer:
          "[Yes / No]. Your first visit starts with a [free / $X] consult with [provider title] that takes about [15 to 30] minutes. If you're a good fit, you can [usually be treated the same day]. [If the consult fee goes toward treatment, say so here.] Book online at [booking link] or call [phone].",
      },
      {
        q: "Who will do my treatment?",
        include: ["Provider names and credentials", "Years of experience", "Your medical director's name"],
        answer:
          "Treatments at [Spa Name] are done by [Full name, credentials] and [Full name, credentials]. Our team has [X] years of combined experience. Every treatment is overseen by our medical director, [Full name, MD].",
      },
      {
        q: "Is [treatment] safe?",
        include: ["Who is trained and licensed to do it", "The most common side effects, and how long they last", "How you check that it's right for each patient"],
        answer:
          "[Treatment] is [FDA-approved for X / a common, well-studied treatment] when it's done by a trained, licensed provider. The most common side effects are [mild swelling, redness or bruising] that go away in [a few days]. Before any treatment, [provider title] reviews your health history to make sure it's right for you.",
      },
      {
        q: "Which treatment is right for me?",
        include: ["It depends on goals, said in the first sentence", "A few simple goal-to-treatment matches", "What happens at the consult, and no pressure"],
        answer:
          "It depends on your goals. [Botox] softens lines caused by movement, [filler] adds volume, and [laser or microneedling] improves skin texture and tone. At your consult, [provider title] will look at your skin, ask what bothers you most and suggest a plan. There's no pressure to book anything that day.",
      },
      {
        q: "Can I get [treatment] if I'm pregnant or breastfeeding?",
        include: ["A clear yes or no", "The reason, in one line", "What to do instead, or when to come back"],
        answer:
          "[No. We don't offer this treatment while you're pregnant or breastfeeding.] [The reason your medical director gives.] [Treatments that may be OK, if any.] Tell us when you book so we can plan the right visit for you.",
      },
    ],
  },
  {
    title: "Treatments",
    items: [
      {
        q: "How long does Botox last?",
        include: ["The number of months, in the first sentence", "When it starts working and when it's full", "What changes how long it lasts"],
        answer:
          "Botox usually lasts [3 to 4] months. You'll see it start working in [3 to 5] days, with full results at about [2] weeks. How long it lasts depends on [the area, your dose and your muscles]. Most patients come back every [3 to 4] months.",
      },
      {
        q: "How long does filler last?",
        include: ["A range of months", "How it changes by area and product", "If it can be dissolved"],
        answer:
          "Most fillers last [6 to 18] months, depending on [the product and the area]. Lip filler often lasts [6 to 12] months, and cheek filler can last [12 to 18] months. Hyaluronic acid fillers can be dissolved if needed. Your provider will tell you what to expect for your treatment.",
      },
      {
        q: "Does it hurt?",
        include: ["What it feels like, in everyday words", "What you do to keep patients comfortable", "How long it takes"],
        answer:
          "Most patients say [treatment] feels like [a quick pinch / a warm snapping feeling]. We use [ice / numbing cream / filler with numbing medicine in it] to keep you comfortable. Most visits are over in [X] minutes.",
      },
      {
        q: "Is there downtime?",
        include: ["How many days, in the first sentence", "What patients might see, like redness or bruising", "When to book before a big event"],
        answer:
          "[Treatment] has [no downtime / about X days of downtime]. You may have [redness, swelling or small bruises] for [X days]. Most people go back to work [right away / the next day]. Book at least [2] weeks before a big event.",
      },
      {
        q: "When will I see results?",
        include: ["When first results show", "When results are full", "When you'll check in with them"],
        answer:
          "You'll see first results in [X days] and full results in [X weeks]. [For treatments done as a series, results build after each session.] We'll book a results check at [X weeks] to see how you're doing.",
      },
      {
        q: "How many laser or microneedling sessions will I need?",
        include: ["A typical number of sessions", "How far apart they are", "What changes the number, and upkeep after"],
        answer:
          "Most patients need [3 to 6] [laser hair removal / microneedling] sessions, spaced [4 to 6] weeks apart. The exact number depends on [your skin, your hair and your goals]. After your series, a visit every [X] months helps keep your results.",
      },
    ],
  },
  {
    title: "Booking and payment",
    items: [
      {
        q: "Do you offer financing?",
        include: ["Yes or no, and the company you use", "How fast and easy it is to apply", "Any minimum amount"],
        answer:
          "Yes. We offer financing through [financing company]. You can apply in a few minutes [at the front desk or online] and see your monthly options before you decide. [Any minimum amount.]",
      },
      {
        q: "Do you have a membership?",
        include: ["The price per month", "What's included", "How to cancel"],
        answer:
          "Yes. Our [membership name] is $[X] a month and includes [what's included, like one facial a month and $X off Botox]. [How to cancel.] Members also get [other perks].",
      },
      {
        q: "Do you need a deposit, and what's your cancellation policy?",
        include: ["The deposit amount, and if it goes toward treatment", "How much notice you need to cancel", "What happens with a late cancel or no-show"],
        answer:
          "We ask for a $[X] deposit to book [treatments or first visits]. It goes toward your treatment. If you need to cancel or move your visit, let us know at least [24 / 48] hours ahead. Late cancellations and no-shows [lose the deposit / pay a $X fee].",
      },
      {
        q: "What should I bring to my first visit?",
        include: ["ID and a list of medicines", "Forms, and how to arrive (clean face, early)", "How early to come"],
        answer:
          "Bring a photo ID, a list of the medicines and supplements you take, and [your intake forms if you filled them out at home]. [Come with a clean face, no makeup, if you can.] Plan to arrive [10] minutes early.",
      },
      {
        q: "Do you take insurance?",
        include: ["The honest answer for cosmetic treatments", "HSA or FSA cards, if you accept them", "Other ways to spread out the cost"],
        answer:
          "Cosmetic treatments like [Botox for lines, filler and facials] usually aren't covered by insurance. [We do / We don't] accept [HSA or FSA cards] for [eligible treatments]. Ask us about [financing or memberships] to spread out the cost.",
      },
    ],
  },
  {
    title: "After treatment",
    items: [
      {
        q: "What should I do after my treatment?",
        include: ["The top 2 or 3 rules, with time frames", "That written aftercare is given", "Who to call if something worries them"],
        answer:
          "For [Botox], stay upright for [4] hours and skip hard workouts for [24] hours. For [filler], avoid [heat, alcohol and pressure on the area] for [24 to 48] hours. You'll get written aftercare before you leave. Call us at [phone] if anything worries you.",
      },
      {
        q: "What if I don't like my results?",
        include: ["Tell us, and how to reach you", "What you can do for each treatment", "Your touch-up policy"],
        answer:
          "Tell us. Call [phone] or text [number] and we'll set up a visit with [provider title]. For Botox, we check results at [2] weeks and can add more if needed. Hyaluronic acid filler can often be adjusted or dissolved. [Your touch-up policy.]",
      },
      {
        q: "Do you offer touch-ups?",
        include: ["Yes or no, and the time window", "If they are free or paid", "What happens after the window"],
        answer:
          "Yes. [Botox] touch-ups within [2 to 3] weeks of your visit are [free / $X per unit]. After that, they're priced like a new treatment. [Your filler touch-up policy.]",
      },
    ],
  },
];

const FREE_COUNT = 5;

function FaqBlock({ faq, n }: { faq: Faq; n: number }) {
  return (
    <div className="ft-block">
      <span className="ft-kicker">FAQ {String(n).padStart(2, "0")}</span>
      <h3>{faq.q}</h3>
      <p><strong>A good answer includes:</strong></p>
      <ul>
        {faq.include.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
      <CopyBlock label="Example answer" text={`${faq.q}\n${faq.answer}`} />
    </div>
  );
}

/** Renders groups, keeping one running FAQ number across the free/locked split. */
function renderRange(from: number, to: number) {
  let n = 0;
  const out: React.ReactNode[] = [];
  for (const g of GROUPS) {
    const items: React.ReactNode[] = [];
    for (const f of g.items) {
      n += 1;
      if (n > from && n <= to) items.push(<FaqBlock key={f.q} faq={f} n={n} />);
    }
    if (items.length) {
      const continued = g.items.length !== items.length && from > 0;
      out.push(
        <div key={g.title}>
          <h2 className="rg-display ft-group-title">
            {g.title}
            {continued ? " (continued)" : ""}
          </h2>
          {items}
        </div>,
      );
    }
  }
  return out;
}

const TOTAL = GROUPS.reduce((s, g) => s + g.items.length, 0);
const t = getTemplate(SLUG);

const faqs = [
  {
    q: "Where should I put FAQs on my med spa website?",
    a: "Put the 3 to 5 questions that fit each treatment on that treatment's page, near the bottom above the book button. A separate FAQ page is fine too, but the treatment pages matter most.",
  },
  {
    q: "Why should the answer come first?",
    a: "Google snippets and AI answers often quote the first sentence of an answer. If that sentence answers the question, it can be used as is. If it starts with a warm-up, it usually gets skipped.",
  },
  {
    q: "Do I need FAQ schema?",
    a: "It helps. FAQ schema is code that labels each question and answer so search engines and AI tools can read them clearly. Most website builders have a plugin or block that adds it.",
  },
  {
    q: "Can I use these answers word for word?",
    a: "Use them as a starting point. Fill in every [bracket] with your real details, change the wording to sound like your spa, and have your medical director approve anything medical first.",
  },
];

export default function PatientFaqList() {
  return (
    <FreeTemplatePage
      slug={SLUG}
      faqs={faqs}
      howTo={[
        "Pick the 3 to 5 questions that fit each treatment and put them on that treatment's page. You don't need all 20 on every page.",
        "Answer the question in the first sentence. AI answers often pull that first sentence, so make it the answer, not a warm-up.",
        "Keep the question in the words patients type, like \"Does Botox hurt?\", not \"Patient comfort.\"",
        "Fill in every [bracket] with your real details, then add FAQ schema to the block.",
        <>
          <strong>Have your medical director approve anything medical before it goes live.</strong> These answers are
          frameworks, not medical advice.
        </>,
      ]}
    >
      <FreeTemplateGate
        slug={SLUG}
        title={t.title}
        lockedCount={`the other ${TOTAL - FREE_COUNT} FAQs`}
        free={
          <>
            <h2 className="rg-display ft-h2">The {TOTAL} Patient FAQs</h2>
            <p className="ft-intro">
              Grouped the way patients think: before booking, treatments, booking and payment, and after treatment. Each
              one has what a good answer must include and a fill-in answer to copy.
            </p>
            {renderRange(0, FREE_COUNT)}
          </>
        }
        locked={
          <>
            {renderRange(FREE_COUNT, TOTAL)}
            <p className="ft-note ft-note--blue">
              Building the page these go on? Use the{" "}
              <Link href={templatePath("treatment-page-template")} className="rg-text-link">treatment page template</Link>.
            </p>
          </>
        }
      />
    </FreeTemplatePage>
  );
}
