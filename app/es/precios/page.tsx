import type { Metadata } from "next";
import Link from "next/link";
import FaqAccordion from "@/components/FaqAccordion";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import SpanishCTA from "@/components/SpanishCTA";
import {
  ES_PATHS,
  ES_PRECIOS,
  ES_PRECIOS_INTRO,
  ES_PRECIOS_FAQS,
  ES_PLANS,
  ES_WEBSITE_ONLY,
  ES_PLAN_DIFFERENCE,
  ES_UPGRADE_LINE,
  esAlternates,
  money,
} from "@/lib/es";
import { canonical, breadcrumbSchema, faqSchema, socialMeta, SITE } from "@/lib/site";

const path = ES_PATHS.precios;
const url = canonical(path);

export const metadata: Metadata = {
  title: { absolute: ES_PRECIOS.metaTitle },
  description: ES_PRECIOS.metaDescription,
  alternates: { canonical: url, languages: esAlternates(path) },
  ...socialMeta({ url, title: ES_PRECIOS.metaTitle, description: ES_PRECIOS.metaDescription }),
};

const crumbs = [
  { name: "Inicio", path: "/" },
  { name: "Español", path: ES_PATHS.hub },
  { name: "Precios", path },
];

export default function SpanishPricingPage() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs), faqSchema(ES_PRECIOS_FAQS)]} />
      <main lang="es">
        <PageHero tone="blue" eyebrow={ES_PRECIOS.eyebrow} title={ES_PRECIOS.h1} subtitle={ES_PRECIOS.heroSub} crumbs={crumbs}>
          <ul className="rg-about-proof">
            {ES_PRECIOS.proof.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </PageHero>

        <section className="rg-svc-band" style={{ background: "#fff", paddingBottom: 0 }}>
          <div className="rg-container" style={{ maxWidth: 820 }}>
            <h2 className="rg-display rg-svc-h2">{ES_PRECIOS_INTRO.heading}</h2>
            <p style={{ fontSize: 17.5, fontWeight: 500, color: "var(--navy)", lineHeight: 1.7, marginTop: 18 }}>{ES_PRECIOS_INTRO.answer}</p>
          </div>
        </section>

        <section className="rg-svc-band" style={{ background: "#fff" }}>
          <div className="rg-container">
            {/* Same .rg-plan* cards as /pricing (styles in globals.css). */}
            <div className="rg-plan-grid rg-plan-grid--three">
              {ES_PLANS.map((p, i) => (
                <div key={p.id} className={`rg-plan${p.bestValue ? " rg-plan--hl rg-plan--best" : ""}`}>
                  {p.bestValue && <span className="rg-plan-ribbon">Mejor valor</span>}
                  <span className="rg-pill">{`Plan ${i + 1} · ${p.job}`}</span>
                  <h3 className="rg-display rg-plan-name">{p.name}</h3>
                  <p className="rg-plan-desc">{p.tagline}</p>
                  <div className="rg-plan-price">
                    <span className="rg-display rg-plan-num">{money(p.price)}</span>
                    <span className="rg-plan-suffix"> al mes</span>
                  </div>
                  <p className="rg-plan-note">{`${p.adSpend ? "+ inversión en anuncios · " : ""}Sin cargo de instalación · mes a mes`}</p>
                  <ul className="rg-plan-list">
                    {p.bullets.map((b) => (
                      <li key={b}>
                        <span className="rg-plan-check" aria-hidden="true">✓</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                  <p className="rg-plan-youdo">
                    <strong>Lo que usted hace:</strong> {p.youDo}
                  </p>
                  {/* TODO(owner): The Foundation goes to STRIPE_LINKS.foundation once the $899 link exists. */}
                  <a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer" className="rg-btn rg-plan-cta">
                    Agendar llamada gratis
                  </a>
                </div>
              ))}
            </div>

            <p className="rg-plan-solo">
              ¿Solo necesita un sitio web?{" "}
              <a href="/api/checkout?plan=site" className="rg-text-link">
                {ES_WEBSITE_ONLY.name}, {money(ES_WEBSITE_ONLY.price)} al mes
              </a>
              <small>+ cargo único de construcción de {money(ES_WEBSITE_ONLY.buildFee)} · mes a mes</small>
            </p>

            <p style={{ fontSize: 14.5, color: "var(--muted)", lineHeight: 1.7, marginTop: 20, maxWidth: "70ch" }}>
              {ES_PLAN_DIFFERENCE} {ES_UPGRADE_LINE}
            </p>

            <p style={{ fontSize: 14.5, color: "var(--muted)", lineHeight: 1.7, marginTop: 28, maxWidth: "70ch" }}>
              Todos los planes son mes a mes. Google y Meta le cobran la inversión en anuncios directamente. ¿Ya es
              cliente? No cambia nada: su plan y su precio se quedan igual. Para empezar, agende una llamada gratis y lo
              hacemos juntos. También puede ver la{" "}
              <Link href="/pricing" hrefLang="en" style={{ fontWeight: 700, color: "var(--blue-ink)" }}>
                página de precios en inglés
              </Link>
              . Para ver qué incluye el sitio web, lea{" "}
              <Link href={ES_PATHS.diseno} style={{ fontWeight: 700, color: "var(--blue-ink)" }}>
                diseño de páginas web
              </Link>
              .
            </p>
          </div>
        </section>

        <section className="rg-svc-band" style={{ background: "var(--cream)" }}>
          <div className="rg-container">
            <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 40px" }}>
              <span className="rg-pill">Preguntas</span>
              <h2 className="rg-display rg-svc-h2">Preguntas Sobre Precios</h2>
            </div>
            <FaqAccordion items={ES_PRECIOS_FAQS} />
          </div>
        </section>

        <SpanishCTA heading="¿No Sabe Qué Plan le Conviene?" text="Agende una llamada corta. Vemos dónde se le están yendo los clientes y le decimos qué plan le queda, sin presión." hidePricingLink />
      </main>
    </>
  );
}
