import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/Icon";
import InnerCTA from "@/components/InnerCTA";
import SpanishCTA from "@/components/SpanishCTA";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import FaqAccordion from "@/components/FaqAccordion";
import { BILINGUAL_PATHS, type BilingualCopy } from "@/lib/bilingualMedspa";
import { ES_ENTITY, esAlternates, money } from "@/lib/es";
import {
  canonical,
  breadcrumbSchema,
  faqSchema,
  SITE,
  LOCAL_BUSINESS_ID,
  ENTITY_LINE,
  socialMeta,
  planPrice,
  usd,
  BUILD_FEE,
  PLANS,
  PLANS_WITH_AD_SPEND,
  WEBSITE_ONLY,
} from "@/lib/site";

/** Plan names stay in English on both pages (brand names); prices come from PLANS / WEBSITE_ONLY. */

export function bilingualMetadata(c: BilingualCopy): Metadata {
  const url = canonical(c.path);
  const title = c.lang === "es" ? { absolute: c.metaTitle } : c.metaTitle;
  const fullTitle = c.lang === "es" ? c.metaTitle : `${c.metaTitle} | ${SITE.name}`;
  return {
    title,
    description: c.metaDescription,
    keywords: c.keywords,
    alternates: { canonical: url, languages: esAlternates(c.path) },
    ...socialMeta({ url, title: fullTitle, description: c.metaDescription }),
  };
}

const h2Intro = { maxWidth: 680, marginBottom: 32 } as const;
const bodyP = { fontSize: 16.5, color: "var(--muted)", lineHeight: 1.75, marginTop: 18 } as const;

export default function BilingualMedspaPage({ copy: c }: { copy: BilingualCopy }) {
  const url = canonical(c.path);
  const es = c.lang === "es";
  const fmt = es ? money : usd;
  const faqs = c.faqs({
    foundation: fmt(planPrice("foundation")),
    waitlist: fmt(planPrice("waitlist")),
    department: fmt(planPrice("department")),
    site: fmt(WEBSITE_ONLY.price),
  });
  const twin = es ? BILINGUAL_PATHS.en : BILINGUAL_PATHS.es;
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: c.h1,
    serviceType: es ? "Marketing para med spas en español" : "Bilingual med spa marketing",
    description: c.metaDescription,
    url,
    inLanguage: c.lang,
    availableLanguage: ["en", "es"],
    audience: { "@type": "BusinessAudience", audienceType: es ? "Med spas y clínicas de estética" : "Med spas and aesthetic practices" },
    areaServed: [{ "@type": "Country", name: "United States" }, { "@type": "AdministrativeArea", name: SITE.areaServed }],
    provider: { "@type": "ProfessionalService", "@id": LOCAL_BUSINESS_ID, name: SITE.name, url: SITE.url },
  };

  return (
    <>
      <JsonLd data={[serviceSchema, breadcrumbSchema(c.crumbs), faqSchema(faqs)]} />
      <main lang={c.lang}>
        <PageHero tone="blue" eyebrow={c.eyebrow} title={c.h1} subtitle={c.heroSub} crumbs={c.crumbs}>
          <div className="rg-cta-actions" style={{ display: "flex", gap: "var(--s3)", flexWrap: "wrap", marginTop: 32 }}>
            <a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer" className="rg-btn rg-cta-cream">
              {c.bookLabel} <span aria-hidden="true">→</span>
            </a>
            <Link href={twin} hrefLang={es ? "en" : "es"} className="rg-btn rg-cta-ghost">
              {c.switchLabel}
            </Link>
          </div>
        </PageHero>

        <section className="rg-svc-band" style={{ background: "#fff" }}>
          <div className="rg-container" style={{ maxWidth: 960 }}>
            <div style={{ maxWidth: 820 }}>
              <span className="rg-pill">{c.answerPill}</span>
              <h2 className="rg-display rg-svc-h2">{c.answerHeading}</h2>
              <p style={{ fontSize: 17.5, fontWeight: 500, color: "var(--navy)", lineHeight: 1.7, marginTop: 18 }}>{c.answer}</p>
              {c.answerBody.map((p) => (
                <p key={p} style={bodyP}>{p}</p>
              ))}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginTop: 40 }} className="svc-grid-responsive">
              {c.stats.map((s) => (
                <div key={s.label} style={{ background: "var(--cream)", border: "1px solid var(--border)", borderRadius: "var(--r-xl)", padding: 24 }}>
                  <p className="rg-display" style={{ fontSize: 40, lineHeight: 1, color: "var(--navy)" }}>{s.value}</p>
                  <p style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.55, marginTop: 10 }}>{s.label}</p>
                </div>
              ))}
            </div>
            <p style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.6, marginTop: 14 }}>{c.statsNote}</p>
          </div>
        </section>

        <section className="rg-svc-band" style={{ background: "var(--cream)" }}>
          <div className="rg-container" style={{ maxWidth: 820 }}>
            <span className="rg-pill">{c.findingsPill}</span>
            <h2 className="rg-display rg-svc-h2">{c.findingsHeading}</h2>
            {c.findings.map((p) => (
              <p key={p} style={bodyP}>{p}</p>
            ))}
          </div>
        </section>

        <section className="rg-svc-band" style={{ background: "#fff" }}>
          <div className="rg-container" style={{ maxWidth: 960 }}>
            <div style={h2Intro}>
              <span className="rg-pill">{c.tablePill}</span>
              <h2 className="rg-display rg-svc-h2">{c.tableHeading}</h2>
              <p style={{ fontSize: 16, color: "var(--muted)", lineHeight: 1.7, marginTop: 14 }}>{c.tableIntro}</p>
            </div>
            <div className="rg-compare" style={{ maxWidth: "none" }}>
              <table style={{ minWidth: 620 }}>
                <caption className="sr-only">{c.tableHeading}</caption>
                <thead>
                  <tr>
                    {c.tableCols.map((col, i) => (
                      <th key={i} scope="col">{col}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {c.tableRows.map((r) => (
                    <tr key={r.label}>
                      <th scope="row">{r.label}</th>
                      <td style={{ textAlign: "left" }}>{r.button}</td>
                      <td style={{ textAlign: "left" }}>
                        <strong style={{ color: "var(--blue-ink)" }}>{r.pages}</strong>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="rg-svc-band" style={{ background: "var(--cream)" }}>
          <div className="rg-container">
            <div style={h2Intro}>
              <span className="rg-pill">{c.playPill}</span>
              <h2 className="rg-display rg-svc-h2">{c.playHeading}</h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }} className="svc-grid-responsive">
              {c.playbook.map((item) => (
                <div key={item.title} style={{ background: "#fff", border: "1px solid var(--border)", borderRadius: "var(--r-xl)", padding: 28 }}>
                  <div style={{ width: 46, height: 46, borderRadius: "var(--r-xl)", background: "var(--blue-wash)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
                    <Icon name={item.icon} size={23} color="var(--blue)" />
                  </div>
                  <h3 style={{ fontSize: 16, fontWeight: 700, color: "var(--navy)", marginBottom: 8 }}>{item.title}</h3>
                  <p style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.65 }}>{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="rg-svc-band" style={{ background: "var(--navy)" }}>
          <div className="rg-container" style={{ maxWidth: 820 }}>
            <span className="rg-pill">{c.homePill}</span>
            <h2 className="rg-display rg-svc-h2" style={{ color: "var(--cream)" }}>{c.homeHeading}</h2>
            <p style={{ fontSize: 16.5, color: "rgba(253,248,236,0.86)", lineHeight: 1.75, marginTop: 16 }}>{c.homeText}</p>
            <p style={{ fontSize: 15.5, color: "var(--cream)", lineHeight: 1.7, marginTop: 14 }}>{es ? ES_ENTITY : ENTITY_LINE}</p>
            <ul style={{ listStyle: "none", margin: "20px 0 0", padding: 0, display: "flex", flexWrap: "wrap", gap: "10px 28px" }}>
              {c.homeLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} style={{ fontSize: 15, fontWeight: 700, color: "var(--blue-on-dark)", textDecoration: "none" }}>
                    {l.label} <span aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="pricing" className="rg-svc-band" style={{ background: "#fff" }}>
          <div className="rg-container" style={{ maxWidth: 960 }}>
            <div style={h2Intro}>
              <span className="rg-pill">{c.pricingPill}</span>
              <h2 className="rg-display rg-svc-h2">{c.pricingHeading}</h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }} className="why-grid-responsive">
              <div style={{ background: "var(--navy)", borderRadius: "var(--r-xl)", padding: 32 }}>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: "var(--cream)" }}>{c.plansLabel}</h3>
                <p className="rg-display" style={{ fontSize: 56, lineHeight: 1, color: "var(--cream)", margin: "12px 0" }}>
                  {fmt(planPrice("foundation"))}<span style={{ fontSize: 22 }}>{c.perMonth}</span>
                </p>
                <p style={{ fontSize: 15, color: "rgba(253,248,236,0.86)", lineHeight: 1.65 }}>{c.plansText}</p>
              </div>
              <div style={{ background: "#fff", border: "1px solid var(--border)", borderRadius: "var(--r-xl)", padding: "20px 28px" }}>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: "var(--navy)", padding: "8px 0" }}>{c.planListHeading}</h3>
                <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
                  {PLANS.map((p) => (
                    <li key={p.id} style={{ display: "flex", justifyContent: "space-between", gap: 16, padding: "12px 0", borderTop: "1px solid var(--border)", fontSize: 15, color: "var(--navy)" }}>
                      <span>{p.name}</span>
                      <strong style={{ whiteSpace: "nowrap" }}>
                        {fmt(p.price)}{c.perMonth}
                        {PLANS_WITH_AD_SPEND.includes(p.id) && <span style={{ display: "block", fontSize: 13, fontWeight: 500, color: "var(--muted)", textAlign: "right" }}>{c.adSpendLabel}</span>}
                      </strong>
                    </li>
                  ))}
                  <li style={{ display: "flex", justifyContent: "space-between", gap: 16, padding: "12px 0", borderTop: "1px solid var(--border)", fontSize: 14, color: "var(--muted)" }}>
                    <span>{c.websiteOnlyLabel}</span>
                    <strong style={{ whiteSpace: "nowrap" }}>{fmt(WEBSITE_ONLY.price)}{c.perMonth}</strong>
                  </li>
                </ul>
                <p style={{ fontSize: 13.5, color: "var(--muted)", lineHeight: 1.6, marginTop: 4 }}>{c.buildFeeLine(fmt(BUILD_FEE))}</p>
              </div>
            </div>
            <p style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.65, marginTop: 20, maxWidth: "70ch" }}>{c.pricingNote}</p>
            <Link href={c.pricingHref} style={{ display: "inline-block", marginTop: 12, fontSize: 15, fontWeight: 700, color: "var(--blue-ink)", textDecoration: "none" }}>
              {c.pricingLinkLabel} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <section className="rg-svc-band" style={{ background: "var(--cream)" }}>
          <div className="rg-container">
            <div style={{ textAlign: "center", marginBottom: 32 }}>
              <span className="rg-pill">{c.faqPill}</span>
              <h2 className="rg-display rg-svc-h2">{c.faqHeading}</h2>
            </div>
            <FaqAccordion items={faqs} />
          </div>
        </section>

        <section className="rg-svc-band" style={{ background: "#fff" }}>
          <div className="rg-container" style={{ maxWidth: 820 }}>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: "var(--navy)" }}>{c.relatedHeading}</h2>
            <p style={{ fontSize: 15, color: "var(--navy)", lineHeight: 1.7, marginTop: 8 }}>
              {c.related.map((r, i) => (
                <span key={r.href}>
                  {i > 0 && " · "}
                  <Link href={r.href} className="rg-text-link">{r.label}</Link>
                </span>
              ))}
            </p>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: "var(--navy)", marginTop: 32 }}>{c.sourcesHeading}</h2>
            <ul style={{ margin: "8px 0 0", paddingLeft: 18, fontSize: 13.5, color: "var(--muted)", lineHeight: 1.7 }}>
              {c.sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="rg-text-link">{s.label}</a>
                </li>
              ))}
            </ul>
            <p style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.6, marginTop: 10 }}>{c.sourcesNote}</p>
          </div>
        </section>

        {es ? <SpanishCTA heading={c.ctaHeading} text={c.ctaText} /> : <InnerCTA heading={c.ctaHeading} text={c.ctaText} />}
      </main>
    </>
  );
}
