/**
 * Cost guides hub, shown on /pricing (Dec 2026). One list so every guide about
 * what marketing costs is one click from the price list.
 *
 * Only list guides whose prices match PLANS in lib/site.ts today. Waiting to be
 * added once their price text is fixed or they go live:
 * - /blog/how-much-does-seo-cost-rio-grande-valley (still shows retired prices)
 * - /blog/how-much-does-a-website-cost-rio-grande-valley (still names retired bundles)
 * - /blog/how-much-does-a-med-spa-website-cost-per-month (not live yet)
 */
export type CostGuide = { href: string; title: string; text: string };

export const SEO_VS_ADS_PATH = "/med-spa-seo-vs-google-ads";

export const COST_GUIDES: CostGuide[] = [
  {
    href: "/blog/how-much-does-medspa-marketing-cost",
    title: "How Much Does Medspa Marketing Cost?",
    text: "What goes into the price, how agencies bill it, and what to ask before you sign.",
  },
  {
    href: "/med-spa-marketing-agency-pricing",
    title: "Med Spa Marketing Agency Pricing Compared",
    text: "What agencies that publish prices charge, plus their contract terms.",
  },
  {
    href: SEO_VS_ADS_PATH,
    title: "Med Spa SEO or Google Ads First?",
    text: "What each one costs, how fast each one starts, and which to do first.",
  },
  {
    href: "/blog/how-much-do-google-ads-cost-rio-grande-valley",
    title: "How Much Do Google Ads Cost?",
    text: "Ad spend vs. management, how Google bills you, and how to set a first budget.",
  },
  {
    href: "/how-to-choose-a-med-spa-marketing-agency",
    title: "How to Choose a Med Spa Marketing Agency",
    text: "Eight things to score, including price, contract terms and who owns what.",
  },
];
