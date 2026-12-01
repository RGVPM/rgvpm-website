import Link from "next/link";
import FreeTemplatePage, { templateMetadata } from "@/components/FreeTemplatePage";
import FreeTemplateGate from "@/components/FreeTemplateGate";
import CopyBlock from "@/components/CopyBlock";
import { getTemplate, templatePath } from "@/lib/freeTemplates";

const SLUG = "treatment-page-template" as const;
export const metadata = templateMetadata(SLUG);

interface Part {
  title: string;
  write: string[];
  why: string;
  example: { label: string; text: string };
}

const FREE_PARTS: Part[] = [
  {
    title: "The H1 (your page title)",
    write: [
      "The treatment name and your city. Use the word patients search, like \"Botox,\" not a vague label like \"Injectables.\"",
      "Formula: [Treatment] in [City], [State].",
      "Put your spa name lower on the page, not in the H1.",
    ],
    why: "Google and AI tools read the H1 first to learn what a page is about. \"Our Services\" tells them nothing. \"Botox in [City], TX\" tells them exactly what you do and where.",
    example: { label: "H1 example", text: "Botox and Dysport in [City], [State]" },
  },
  {
    title: "The answer at the top (2 sentences)",
    write: [
      "Two sentences right under the H1.",
      "Say what it is, who it's for, when results show, and the price or price range.",
      "No welcome message. Start with the answer.",
    ],
    why: "Google snippets and AI answers often pull the first sentences on a page. If those sentences answer the patient's question, your spa becomes the answer.",
    example: {
      label: "Intro example",
      text: "[Spa Name] offers Botox and Dysport in [City] to soften frown lines, forehead lines and crow's feet for adults who want a rested look without surgery. Most patients see results in [3 to 5] days, with full results at about [2] weeks, and treatment starts at $[X] per unit.",
    },
  },
  {
    title: "Who it's for, and who it's not for",
    write: [
      "3 to 5 lines on who is a good fit.",
      "3 to 5 lines on who should wait or pick something else. Be honest.",
      "End by saying the provider reviews health history at the consult.",
    ],
    why: "Patients trust a page that says who a treatment is not for. It also answers \"is Botox right for me?\", a question people ask Google and AI tools every day.",
    example: {
      label: "Who it's for example",
      text: `Botox may be a good fit if you:
- See lines between your brows, on your forehead or around your eyes when you move your face
- Want a quick visit with little or no downtime
- Are [18] or older and in good general health

Botox may not be right for you if you:
- Are pregnant or breastfeeding
- Have [a nerve or muscle condition, such as myasthenia gravis]
- Are allergic to [ingredients in the product]
- Have an infection or skin problem where you'd be treated

Your provider will go over your health history at your consult.`,
    },
  },
];

const LOCKED_PARTS: Part[] = [
  {
    title: "What happens at the visit",
    write: [
      "Numbered steps from check-in to checkout.",
      "How long each step takes, and the total visit time.",
      "When they can go back to work.",
    ],
    why: "Not knowing what will happen is what stops many first-time patients from booking. Clear steps calm nerves and give AI tools simple facts to quote.",
    example: {
      label: "Visit steps example",
      text: `What happens at your visit
1. Check in and fill out your health history. ([5 to 10] minutes)
2. Meet with [Provider name, title]. You'll talk about your goals and which areas to treat.
3. Your provider cleans your skin and may mark the treatment points.
4. A few small injections with a very fine needle. ([10 to 15] minutes)
5. You get your aftercare steps and book your [2-week] results check.

Most visits take about [30] minutes. You can go back to work right after.`,
    },
  },
  {
    title: "Results and how long they last",
    write: [
      "When results start, when they are full, and how long they last.",
      "What changes how long they last.",
      "Use your medical director's numbers, not a number you saw online.",
    ],
    why: "\"How long does Botox last?\" is one of the most common questions about the treatment. Answer it on the page, with your numbers, so Google and AI tools can use your answer.",
    example: {
      label: "Results example",
      text: "You'll start to see results in [3 to 5] days. Full results show at about [2] weeks. Results usually last [3 to 4] months. How long they last depends on [the area treated, your dose, your muscles and how often you're treated]. Many patients come back every [3 to 4] months to keep their results.",
    },
  },
  {
    title: "Downtime and aftercare",
    write: [
      "Downtime first, in one line.",
      "A short do and don't list, with time frames.",
      "When to call you, and the number to call.",
    ],
    why: "Patients plan treatments around work and events. Clear aftercare on the page also cuts down on calls to your front desk.",
    example: {
      label: "Aftercare example",
      text: `There's no downtime. You may see small bumps or redness where you were treated for [about an hour]. Some people get a small bruise.

For the first [4] hours:
- Stay upright. Don't lie down.
- Don't rub or press on the treated areas.

For the first [24] hours:
- Skip hard workouts, saunas and hot yoga.
- Skip alcohol if you bruise easily.

Call us at [phone] if you have [trouble swallowing, speaking or breathing, or drooping eyelids].`,
    },
  },
  {
    title: "Price",
    write: [
      "A price, a starting price or a range.",
      "How you charge (per unit or per area) and what a typical visit costs.",
      "Memberships or financing, if you offer them.",
    ],
    why: "Price is the first question most patients have. When a page hides it, people call around or leave. Google and AI tools can only repeat a price your page shows, and a range still answers the question.",
    example: {
      label: "Price example",
      text: "Botox at [Spa Name] is $[X] per unit. Most forehead treatments use [X to X] units, so a typical visit costs $[X to X]. Dysport is $[X] per unit. Members save $[X] per unit. Financing is available through [financing company]. Your provider will give you an exact price at your consult.",
    },
  },
  {
    title: "Your provider",
    write: [
      "Full name, title and credentials (RN, NP, PA, MD).",
      "Years injecting and where they trained.",
      "Your medical director's name, and a real photo of the provider.",
    ],
    why: "Patients want to know who is holding the needle. Google looks for proof of real experience on medical pages, and AI tools are more likely to name providers they can verify.",
    example: {
      label: "Provider example",
      text: "Your Botox is done by [Full name], [credentials, like RN or NP], who has been injecting for [X] years. [First name] trained with [training program or company] and [one line about their approach]. Every treatment is overseen by our medical director, [Full name, MD].",
    },
  },
  {
    title: "Before and after photos",
    write: [
      "Real patients only, with written consent to use the photos online.",
      "Same lighting, angle and face in both photos. No filters or edits.",
      "A caption with the treatment, the amount used and the time between photos.",
    ],
    why: "Real photos are the strongest proof a treatment page can show. Edited or stock photos lose trust fast and can break advertising rules.",
    example: {
      label: "Photo caption example",
      text: "Real [Spa Name] patient. Forehead and frown lines, [X] units of Botox. Photos taken before and [2] weeks after treatment. No filters. Results vary from person to person. Shared with the patient's written permission.",
    },
  },
  {
    title: "FAQ block (5 questions)",
    write: [
      "5 short questions in the words patients use.",
      "Answer each one in the first sentence, then add detail.",
      "Add FAQ schema to this block (see the checklist below).",
    ],
    why: "These match the exact questions people type into Google and AI tools. A clear first sentence is the part most likely to be quoted.",
    example: {
      label: "FAQ block example",
      text: `Does Botox hurt?
Most patients say it feels like a quick pinch. [We can use ice or numbing cream if you'd like.]

How long does Botox last?
Results usually last [3 to 4] months.

What's the difference between Botox and Dysport?
Both relax the muscles that cause lines. [How your provider explains the difference.] Your provider will help you choose.

Can I go back to work after Botox?
Yes. Most people go right back to work. Skip hard workouts for [24] hours.

How much does Botox cost at [Spa Name]?
Botox is $[X] per unit, and most visits cost $[X to X].`,
    },
  },
  {
    title: "The book button",
    write: [
      "A button that opens your online booking page in your EMR, set to this treatment if your EMR allows it.",
      "Put it near the top of the page and again at the bottom.",
      "Add your phone number as a tap-to-call link.",
    ],
    why: "Every extra step loses patients. A button that opens booking for this exact treatment turns readers into booked visits.",
    example: {
      label: "Book section example",
      text: `Ready to book?
Book your Botox visit online in about a minute, or call us at [phone].
Button text: Book Botox
Button link: [your EMR booking link for this treatment]`,
    },
  },
  {
    title: "Links to your other pages",
    write: [
      "3 to 5 links to related pages.",
      "Related treatments, your membership or price page, provider bios and your contact page.",
      "Use clear link words, like \"lip filler in [City],\" not \"click here.\"",
    ],
    why: "Links help Google find and understand all your treatment pages. They also keep patients reading instead of leaving.",
    example: {
      label: "Links example",
      text: `Related treatments: Dermal filler in [City] | Lip filler in [City] | Chemical peels in [City]
Learn more: Membership plans | Meet our providers | Contact and directions`,
    },
  },
];

const CHECKLIST: { item: string; detail: string }[] = [
  { item: "One treatment per page.", detail: "Don't put Botox, filler and lasers on one \"Injectables\" page. Each treatment gets its own page so it can show up for its own searches." },
  { item: "URL format: /[treatment]-[city].", detail: "Short, lowercase, words split by dashes. Example: /botox-[city]." },
  { item: "Title tag, about 60 characters.", detail: "Formula below. Longer titles get cut off in Google." },
  { item: "Meta description, about 155 characters.", detail: "Formula below. This is the gray text under your link in Google." },
  { item: "Alt text on every photo.", detail: "Describe what the photo shows, then where. Formula below." },
  { item: "FAQ schema on the FAQ block.", detail: "FAQPage schema is code that labels each question and answer so search engines and AI tools can read them. Most website builders have a plugin or block for it." },
  { item: "Name, address and phone in the footer.", detail: "They must match your Google Business Profile exactly, down to \"Suite\" vs \"Ste.\"" },
  { item: "Fast on a phone.", detail: "Test the page with Google PageSpeed Insights. Compress big photos before you upload them." },
  { item: "Book button visible on a phone without scrolling.", detail: "Open the page on your own phone and check." },
];

function PartBlock({ part, n }: { part: Part; n: number }) {
  return (
    <div className="ft-block">
      <span className="ft-kicker">Section {String(n).padStart(2, "0")}</span>
      <h3>{part.title}</h3>
      <p><strong>What to write:</strong></p>
      <ul>
        {part.write.map((w) => (
          <li key={w}>{w}</li>
        ))}
      </ul>
      <p><strong>Why it matters:</strong> {part.why}</p>
      <CopyBlock label={part.example.label} text={part.example.text} />
    </div>
  );
}

const t = getTemplate(SLUG);

const faqs = [
  {
    q: "What should a med spa treatment page include?",
    a: "A clear H1 with the treatment and city, a two-sentence answer at the top, who it's for and not for, what happens at the visit, results, downtime and aftercare, price, the provider, real before and after photos, a short FAQ and a book button that opens your online booking.",
  },
  {
    q: "Should I show prices on my treatment pages?",
    a: "We recommend it. Price is the first question most patients have, and Google and AI tools can only repeat a price your page shows. A starting price or a range works if your prices vary.",
  },
  {
    q: "Should every treatment have its own page?",
    a: "Yes. One page per treatment lets Google and AI tools match each page to one kind of search, like \"Botox in [City].\" A single page that lists ten treatments rarely shows up for any of them.",
  },
  {
    q: "How long should a treatment page be?",
    a: "There's no magic word count. Cover every section in this template in short, clear sentences. That answers what patients want to know, and that's what matters.",
  },
  {
    q: "Can I use this template for treatments other than Botox?",
    a: "Yes. The sections work for filler, lasers, microneedling, facials, peels and weight loss. Keep the order and swap the Botox details for your treatment's details.",
  },
];

export default function TreatmentPageTemplate() {
  return (
    <FreeTemplatePage
      slug={SLUG}
      faqs={faqs}
      howTo={[
        "Pick one treatment. Make one page per treatment, like Botox, lip filler or laser hair removal.",
        "Go section by section. Read what to write, then copy the example and fill in every [bracket].",
        "Keep the order: the answer at the top, the book button at the bottom.",
        <>
          <strong>Have your medical director approve anything medical before it goes live.</strong> The examples are
          frameworks, not medical advice.
        </>,
        <>
          Run the page checklist at the end, publish, then test your site with{" "}
          <Link href="/scanrank" className="rg-text-link">ScanRank</Link>, our free AI readiness score.
        </>,
      ]}
    >
      <FreeTemplateGate
        slug={SLUG}
        title={t.title}
        lockedCount="9 more sections and the page checklist"
        free={
          <>
            <h2 className="rg-display ft-h2">The Treatment Page Blueprint</h2>
            <p className="ft-intro">
              12 sections, in the order they should appear on the page. The examples are written for Botox and Dysport
              at [Spa Name] in [City]. Swap in your own treatment and details.
            </p>
            {FREE_PARTS.map((p, i) => (
              <PartBlock key={p.title} part={p} n={i + 1} />
            ))}
          </>
        }
        locked={
          <>
            {LOCKED_PARTS.map((p, i) => (
              <PartBlock key={p.title} part={p} n={i + 1 + FREE_PARTS.length} />
            ))}
            <p className="ft-note ft-note--blue">
              Need answers for the FAQ block? The{" "}
              <Link href={templatePath("patient-faq-list")} className="rg-text-link">20 patient FAQs</Link> template has
              fill-in answers to the questions patients ask most.
            </p>

            <h2 className="rg-display ft-group-title">Page Checklist</h2>
            <p className="ft-intro">Check every line before the page goes live.</p>
            <div className="ft-block">
              <ul>
                {CHECKLIST.map((c) => (
                  <li key={c.item}>
                    <strong>{c.item}</strong> {c.detail}
                  </li>
                ))}
              </ul>
              <CopyBlock
                label="Title tag formula (about 60 characters)"
                text={"[Treatment] in [City], [State] | [Spa Name]\nExample: Botox in [City], TX | [Spa Name]"}
              />
              <CopyBlock
                label="Meta description formula (about 155 characters)"
                text={"[Treatment] in [City] by [credentials] injectors. Results in [X] days, from $[X]. Book online at [Spa Name] or call [phone]."}
              />
              <CopyBlock
                label="Alt text formula"
                text={"[What the photo shows] at [Spa Name] in [City]\nExample: Nurse injector treating forehead lines at [Spa Name] in [City]"}
              />
            </div>
          </>
        }
      />
    </FreeTemplatePage>
  );
}
