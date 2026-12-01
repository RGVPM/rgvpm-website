import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import FaqAccordion from "@/components/FaqAccordion";
import InnerCTA from "@/components/InnerCTA";
import JsonLd from "@/components/JsonLd";
import { canonical, breadcrumbSchema, faqSchema, SITE, socialMeta, ORGANIZATION_ID } from "@/lib/site";
import { FREE_TEMPLATES, FREE_TOOLS_PATH, OTHER_FREE_TOOLS, templatePath } from "@/lib/freeTemplates";

const path = FREE_TOOLS_PATH;
const url = canonical(path);
const title = "Free Tools for Med Spas";
const description =
  "Free tools and templates for med spas: an AI readiness score, a Meta ad checker, a treatment page template, 20 patient FAQs, review texts and a Google profile checklist.";

export const metadata: Metadata = {
  title: "Free Tools and Templates for Med Spas",
  description,
  alternates: { canonical: url },
  ...socialMeta({ url, title: `Free Tools and Templates for Med Spas | ${SITE.name}`, description }),
};

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Free Tools", path },
];

type Card = { href: string; type: string; title: string; text: string; cta: string };

const CARDS: Card[] = [
  ...OTHER_FREE_TOOLS.map((o) => ({ href: o.path, type: "Free tool", title: o.title, text: o.card, cta: "Use the tool" })),
  ...FREE_TEMPLATES.map((t) => ({ href: templatePath(t.slug), type: "Free template", title: t.title, text: t.card, cta: "Get the template" })),
];

const faqs = [
  {
    q: "Are these tools really free?",
    a: "Yes. ScanRank and the Med Spa Ad Checker give you results right away. The templates show the first part to everyone, and the rest opens when you enter your name and email once.",
  },
  {
    q: "Who are these templates for?",
    a: "Med spa and aesthetic practice owners, managers and front desk teams who want to fix their website, Google profile and reviews themselves.",
  },
  {
    q: "Can you do this work for my spa instead?",
    a: "Yes. Book fifteen minutes with Kelsey and we'll tell you how we'd handle it for your spa. You can also see our plans on the pricing page.",
  },
];

const pageSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${url}#webpage`,
  url,
  name: title,
  description,
  isAccessibleForFree: true,
  publisher: { "@id": ORGANIZATION_ID },
  mainEntity: {
    "@type": "ItemList",
    itemListElement: CARDS.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.title,
      url: canonical(c.href),
    })),
  },
};

export default function FreeToolsPage() {
  return (
    <>
      <JsonLd data={[pageSchema, breadcrumbSchema(crumbs), faqSchema(faqs)]} />
      <main>
        <PageHero
          tone="blue"
          eyebrow="Free for med spas"
          title={title}
          subtitle="We give away the how-to. Use these to fix your website, your Google profile and your reviews yourself. If you'd rather we do it, book 15 minutes with Kelsey."
          crumbs={crumbs}
        />

        <section className="rg-svc-band" style={{ background: "#fff" }}>
          <div className="rg-container">
            <ul className="rg-hats" style={{ marginTop: 0 }}>
              {CARDS.map((c) => (
                <li key={c.href}>
                  <Link href={c.href} className="rg-hat">
                    <span className="rg-hat-pill">{c.type}</span>
                    <h2 className="rg-display rg-hat-title">{c.title}</h2>
                    <span className="rg-hat-rule" aria-hidden="true" />
                    <p className="rg-hat-text">{c.text}</p>
                    <span className="rg-hat-more">
                      {c.cta} <span aria-hidden="true">→</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="rg-svc-band ft-band-tight" style={{ background: "var(--cream)" }}>
          <div className="rg-container ft-wrap">
            <span className="rg-pill">How it works</span>
            <h2 className="rg-display rg-svc-h2">Use Them in This Order</h2>
            <ol className="ft-steps">
              <li>
                Run <Link href="/scanrank" className="rg-text-link">ScanRank</Link>{" "}on your website to see what Google and
                AI tools can and can&apos;t read.
              </li>
              <li>
                Fix your Google profile with the{" "}
                <Link href={templatePath("google-business-profile-checklist")} className="rg-text-link">checklist</Link>.
              </li>
              <li>
                Build one page per treatment with the{" "}
                <Link href={templatePath("treatment-page-template")} className="rg-text-link">treatment page template</Link>{" "}
                and the <Link href={templatePath("patient-faq-list")} className="rg-text-link">patient FAQs</Link>.
              </li>
              <li>
                Start asking every patient for a review with the{" "}
                <Link href={templatePath("review-request-texts")} className="rg-text-link">review request texts</Link>.
              </li>
              <li>
                Running Facebook or Instagram ads? Check each one with the{" "}
                <Link href="/med-spa-ad-checker" className="rg-text-link">Med Spa Ad Checker</Link> before you publish.
              </li>
            </ol>
          </div>
        </section>

        <section className="rg-svc-band" style={{ background: "#fff" }}>
          <div className="rg-container">
            <div style={{ textAlign: "center", marginBottom: 32 }}>
              <span className="rg-pill">FAQ</span>
              <h2 className="rg-display rg-svc-h2">Free Tools Questions</h2>
            </div>
            <FaqAccordion items={faqs} />
          </div>
        </section>

        <InnerCTA
          heading="Rather We Do It for You?"
          text="Book fifteen minutes with Kelsey. Tell us what you want done and we'll tell you how we'd handle it for your spa."
        />
      </main>
    </>
  );
}
