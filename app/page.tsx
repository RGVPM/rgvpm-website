import type { Metadata } from "next";
import HomeHero from "@/components/home/HomeHero";
import { IndustryStrip } from "@/components/Sections";
import Capabilities from "@/components/home/Capabilities";
import ProblemsSolved from "@/components/home/ProblemsSolved";
import Process from "@/components/home/Process";
import SocialFollow from "@/components/home/SocialFollow";
import BlogEditorial from "@/components/home/BlogEditorial";
import HomeFaq from "@/components/home/HomeFaq";
import FinalCta from "@/components/home/FinalCta";
import JsonLd from "@/components/JsonLd";
import { display } from "@/components/home/fonts";
import { faqSchema, socialMeta, SITE, PLANS } from "@/lib/site";
import { homeFaqs } from "@/lib/faqs";
import { esAlternates } from "@/lib/es";

export default function Home() {
  return (
    <>
      {/* Business + WebSite nodes are emitted site-wide from app/layout.tsx. */}
      <JsonLd data={[faqSchema(homeFaqs)]} />
      {/* rg-home scopes the homepage's restyle (headings, logo strip) so
          shared classes keep their look on every other page. */}
      <main className={`rg-home ${display.variable}`}>
        <HomeHero />
        {/* Client logo marquee — each logo links out to the client's site. */}
        <IndustryStrip />
        <Capabilities />
        <ProblemsSolved />
        <Process />
        <SocialFollow />
        <BlogEditorial />
        <HomeFaq />
        <FinalCta />
      </main>
    </>
  );
}

// Keep "AI & Marketing Agency" in the title (owner's positioning call).
const HOME_TITLE = "AI & Digital Marketing Agency | Harlingen TX & Nationwide";
const HOME_DESCRIPTION = `AI & marketing agency for med spas and aesthetic practices, based in Harlingen, TX, serving practices nationwide: websites, SEO, ads and AI follow-up. From $${PLANS[0].price}/mo.`;

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  alternates: { canonical: SITE.url, languages: esAlternates("/") },
  ...socialMeta({ url: SITE.url, title: HOME_TITLE, description: HOME_DESCRIPTION }),
};
