import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { serviceSlugs } from "@/lib/services";
import { citySlugs, webDesignCityPath, aiCityPath, aiCityIndexable } from "@/lib/cities";
import { localSeoCityPath, LOCAL_SEO_CITIES } from "@/lib/localSeo";
import { googleAdsCityPath, googleAdsCityIndexable, GOOGLE_ADS_CITIES } from "@/lib/googleAds";
import { gbpCityPath, gbpCityIndexable, GBP_CITIES } from "@/lib/gbp";
import { POSTS } from "@/lib/posts";
import { ES_PATHS, esAlternates } from "@/lib/es";
import { TEXAS_CITIES } from "@/lib/texasMedspa";
import { VS_PAGES, GUIDE_PATH } from "@/lib/vsPages";
import { MEDSPA_SERVICE_LIST } from "@/lib/medspaServicePages";
import { FREE_TEMPLATES, FREE_TOOLS_PATH, templatePath } from "@/lib/freeTemplates";
import { SEO_VS_ADS_PATH } from "@/lib/costGuides";

/**
 * Last real content update for non-blog pages. Bump this by hand when page
 * copy changes; don't use `new Date()` (a lastmod that is always "now" teaches
 * Google to ignore it). Blog posts use their own dates from lib/posts.ts.
 * changefreq and priority are left out on purpose: Google ignores both.
 */
const PAGES_LAST_MODIFIED = "2026-11-21";

/**
 * The 3-plan pricing (2026-12-17, #156/#157) changed the prices and plan copy on
 * every page below that reads from PLANS. Their lastmod moves to that day so
 * search and AI crawlers re-read the new prices instead of the old add-on menu.
 */
const PRICING_3_PLANS = "2026-12-17";

/** Pages whose meta description was shortened to fit Google's snippet (90-day plan W13). */
const SNIPPET_PASS_W13 = [
  "/learn-claude-code",
  "/claude-code-templates",
  "/med-spa-ad-checker",
  "/ai-implementation-mcallen-tx",
  "/website-design-mission-tx",
  "/website-design-san-benito-tx",
  "/website-design-pharr-tx",
  "/med-spa-marketing-houston-tx",
  "/med-spa-marketing-dallas-tx",
  "/services/social-media-newsletter",
];

/** Pages updated after PAGES_LAST_MODIFIED, with their own date. */
const PAGE_LAST_MODIFIED: Record<string, string> = {
  "/": "2026-12-20",
  "/about": "2026-11-22",
  "/services": PRICING_3_PLANS,
  "/services/local-seo": PRICING_3_PLANS,
  "/services/paid-advertising": PRICING_3_PLANS,
  "/services/google-business-profile": PRICING_3_PLANS,
  "/services/social-media-newsletter": PRICING_3_PLANS,
  "/services/lead-management": PRICING_3_PLANS,
  "/pricing": PRICING_3_PLANS,
  [SEO_VS_ADS_PATH]: PRICING_3_PLANS,
  "/medspa-marketing": PRICING_3_PLANS,
  "/growth99-alternatives": PRICING_3_PLANS,
  "/med-spa-marketing-agency-pricing": PRICING_3_PLANS,
  [GUIDE_PATH]: PRICING_3_PLANS,
  ...Object.fromEntries(VS_PAGES.map((v) => [v.path, PRICING_3_PLANS])),
  "/digital-marketing-harlingen-tx": PRICING_3_PLANS,
  "/research/texas-med-spa-website-report-2026": "2026-11-22",
  "/scanrank": "2026-11-22",
  "/med-spa-ad-checker": "2026-11-25",
  [FREE_TOOLS_PATH]: "2026-12-01",
  ...Object.fromEntries(FREE_TEMPLATES.map((t) => [templatePath(t.slug), "2026-12-01"])),
  "/areas-we-serve": "2026-11-30",
  "/bilingual-med-spa-marketing": PRICING_3_PLANS,
  ...Object.fromEntries(Object.values(ES_PATHS).map((p) => [p, PRICING_3_PLANS])),
  "/built-by-rgvpm": PRICING_3_PLANS,
  "/company-facts": PRICING_3_PLANS,
  ...Object.fromEntries(TEXAS_CITIES.map((c) => [c.path, PRICING_3_PLANS])),
  ...Object.fromEntries(MEDSPA_SERVICE_LIST.map((p) => [p.path, PRICING_3_PLANS])),
  // Shorter meta descriptions (90-day plan W13). Listed last so they win over the dates above.
  ...Object.fromEntries(SNIPPET_PASS_W13.map((path) => [path, "2026-12-28"])),
};

/** Pages with an /es twin (both sides of each pair). */
const HAS_SPANISH_TWIN = new Set<string>([...Object.values(ES_PATHS), "/", "/pricing", "/services/website-design", "/bilingual-med-spa-marketing"]);

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "/",
    "/services",
    "/medspa-marketing",
    "/growth99-alternatives",
    "/med-spa-marketing-agency-pricing",
    // Buyer's guide + RGVPM vs <competitor> pages (lib/vsPages.ts).
    GUIDE_PATH,
    ...VS_PAGES.map((v) => v.path),
    // Med spa service pages (lib/medspaServicePages.ts).
    ...MEDSPA_SERVICE_LIST.map((p) => p.path),
    "/research/texas-med-spa-website-report-2026",
    "/scanrank",
    "/med-spa-ad-checker",
    // Free tools hub (/tools) + the three email-gated templates (lib/freeTemplates.ts).
    FREE_TOOLS_PATH,
    ...FREE_TEMPLATES.map((t) => templatePath(t.slug)),
    "/areas-we-serve",
    // English twin of /es/marketing-para-med-spas (lib/bilingualMedspa.ts).
    "/bilingual-med-spa-marketing",
    // Answer page: med spa SEO or Google Ads first (lib/costGuides.ts).
    SEO_VS_ADS_PATH,
    // Texas metro med spa pages (lib/texasMedspa.ts).
    ...TEXAS_CITIES.map((c) => c.path),
    "/digital-marketing-harlingen-tx",
    "/pricing",
    // Paid-traffic offer page. Indexable and canonical to itself — it targets
    // "$0 upfront website" intent that /pricing doesn't. Its thank-you page is
    // noindex and deliberately absent here.
    "/learn-claude-code",
    "/claude-code-templates",
    "/about",
    // Quotable company facts in FAQPage schema (lib/companyFacts.ts).
    "/company-facts",
    // Landing page for the "Designed by RGV Performance Marketing" credit links.
    "/built-by-rgvpm",
    "/contact",
    "/blog",
    // Legal pages are indexable (index, follow) so they belong here too.
    "/privacy",
    "/terms",
  ];

  const servicePaths = serviceSlugs.map((slug) => `/services/${slug}`);

  // Specialized service pages (not part of the lib/services data set).
  const specializedServicePaths = ["/services/website-design", "/services/ai-implementation"];

  // City landing pages for website design + AI implementation. Noindexed
  // (thin) city pages stay out of the sitemap; see the *_INDEXABLE_CITIES sets.
  const cityPaths = citySlugs.flatMap((slug) => [
    webDesignCityPath(slug),
    ...(aiCityIndexable(slug) ? [aiCityPath(slug)] : []),
  ]);

  // Local SEO, Google Ads and Google Business Profile city landing pages.
  const localSeoPaths = Object.keys(LOCAL_SEO_CITIES).map(localSeoCityPath);
  const googleAdsPaths = Object.keys(GOOGLE_ADS_CITIES).filter(googleAdsCityIndexable).map(googleAdsCityPath);
  const gbpPaths = Object.keys(GBP_CITIES).filter(gbpCityIndexable).map(gbpCityPath);

  const pages = [
    ...staticPaths,
    ...servicePaths,
    ...specializedServicePaths,
    ...cityPaths,
    ...localSeoPaths,
    ...googleAdsPaths,
    ...gbpPaths,
    ...Object.values(ES_PATHS),
  ].map((path) => ({
    url: path === "/" ? SITE.url : `${SITE.url}${path}`,
    lastModified: PAGE_LAST_MODIFIED[path] ?? PAGES_LAST_MODIFIED,
    // English/Spanish pairs list each other as hreflang alternates.
    ...(HAS_SPANISH_TWIN.has(path) ? { alternates: { languages: esAlternates(path) } } : {}),
  }));

  // Blog posts: the post's own modified date (falls back to published).
  const posts = POSTS.map((p) => ({
    url: `${SITE.url}/blog/${p.slug}`,
    lastModified: p.dateModified || p.datePublished,
  }));

  return [...pages, ...posts];
}
