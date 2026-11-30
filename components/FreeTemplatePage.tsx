import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import FaqAccordion, { type FaqItem } from "@/components/FaqAccordion";
import InnerCTA from "@/components/InnerCTA";
import JsonLd from "@/components/JsonLd";
import { canonical, breadcrumbSchema, faqSchema, SITE, socialMeta, ORGANIZATION_ID } from "@/lib/site";
import {
  FREE_TEMPLATES,
  FREE_TOOLS_PATH,
  OTHER_FREE_TOOLS,
  getTemplate,
  templatePath,
  type FreeTemplateSlug,
} from "@/lib/freeTemplates";

/** Metadata for one /free-tools/<slug> page. */
export function templateMetadata(slug: FreeTemplateSlug): Metadata {
  const t = getTemplate(slug);
  const url = canonical(templatePath(slug));
  return {
    title: t.metaTitle,
    description: t.description,
    alternates: { canonical: url },
    ...socialMeta({ url, title: `${t.metaTitle} | ${SITE.name}`, description: t.description }),
  };
}

/**
 * Shared shell for the four free templates: hero, "How to use this",
 * the template itself (children, usually a FreeTemplateGate), cross-links
 * to the other free tools, a short FAQ and the booking band.
 */
export default function FreeTemplatePage({
  slug,
  howTo,
  faqs,
  children,
}: {
  slug: FreeTemplateSlug;
  howTo: ReactNode[];
  faqs: FaqItem[];
  children: ReactNode;
}) {
  const t = getTemplate(slug);
  const path = templatePath(slug);
  const url = canonical(path);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Free Tools", path: FREE_TOOLS_PATH },
    { name: t.title, path },
  ];

  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: t.title,
    description: t.description,
    isAccessibleForFree: true,
    publisher: { "@id": ORGANIZATION_ID },
    isPartOf: { "@id": `${canonical(FREE_TOOLS_PATH)}#webpage` },
  };

  const others = FREE_TEMPLATES.filter((x) => x.slug !== slug);

  return (
    <>
      <JsonLd data={[pageSchema, breadcrumbSchema(crumbs), faqSchema(faqs)]} />
      <main>
        <PageHero tone="blue" eyebrow="Free template for med spas" title={t.title} subtitle={t.subtitle} crumbs={crumbs} />

        <section className="rg-svc-band ft-band-tight" style={{ background: "#fff" }}>
          <div className="rg-container ft-wrap">
            <span className="rg-pill">How to use this</span>
            <h2 className="rg-display rg-svc-h2">How to Use This Template</h2>
            <ol className="ft-steps">
              {howTo.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ol>
          </div>
        </section>

        <section className="rg-svc-band" style={{ background: "var(--cream)" }} id="template">
          <div className="rg-container ft-wrap">{children}</div>
        </section>

        <section className="rg-svc-band ft-band-tight" style={{ background: "#fff" }}>
          <div className="rg-container ft-wrap">
            <span className="rg-pill">More free tools</span>
            <h2 className="rg-display rg-svc-h2">Keep Going</h2>
            <ul className="ft-more">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={templatePath(o.slug)} className="ft-more-link">
                    <strong>{o.title}</strong>
                    <span>{o.card}</span>
                  </Link>
                </li>
              ))}
              {OTHER_FREE_TOOLS.map((o) => (
                <li key={o.path}>
                  <Link href={o.path} className="ft-more-link">
                    <strong>{o.title}</strong>
                    <span>{o.card}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="rg-svc-body" style={{ marginTop: 24 }}>
              See every free tool on one page: <Link href={FREE_TOOLS_PATH} className="rg-text-link">Free Tools for Med Spas</Link>.
            </p>
          </div>
        </section>

        <section className="rg-svc-band" style={{ background: "var(--cream)" }}>
          <div className="rg-container">
            <div style={{ textAlign: "center", marginBottom: 32 }}>
              <span className="rg-pill">FAQ</span>
              <h2 className="rg-display rg-svc-h2">Questions About This Template</h2>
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
