export const SITE = {
  name: "RGV Performance Marketing",
  url: "https://rgvperformancemarketing.com",
  email: "info@rgvperformancemarketing.com",
  /** E.164 for tel: links + schema. */
  phone: "+19567939152",
  /** Human-readable phone for display. */
  phoneHuman: "(956) 793-9152",
  city: "Harlingen",
  region: "TX",
  areaServed: "Rio Grande Valley",
  phoneDisplay: "956",
  /** Approx. coordinates for Harlingen, TX (service-area business — no public street address). */
  geo: { latitude: 26.1906, longitude: -97.6961 },
  description:
    "RGV Performance Marketing is an AI & marketing agency for med spas and aesthetic practices, based in Harlingen, Texas, serving practices nationwide. We build websites, Google and local SEO, social and ads, plus the AI systems that answer calls and follow up with every lead.",
  team: "The RGV Performance Marketing Team",
  /** Booking / discovery-call URL (used as a contact action). */
  bookingUrl: "https://api.rgvperformancemarketing.com/widget/bookings/rgvpmdiscoverycall",
} as const;

/**
 * The one-sentence company description (owner's wording, 2026-11-22). Use it
 * verbatim wherever the site describes the company: metadata, schema, llms.txt,
 * About, footer. City and service pages keep their own copy.
 */
export const ENTITY_LINE =
  "RGV Performance Marketing is an AI & marketing agency for med spas and aesthetic practices, based in Harlingen, Texas, serving practices nationwide.";

/** Short form for tight spaces (footer, meta descriptions). */
export const ENTITY_SHORT =
  "An AI & marketing agency for med spas and aesthetic practices, based in Harlingen, Texas, serving practices nationwide.";

/**
 * Tells AI engines and Google which "RGV" marketing company this is. Do not
 * name other businesses here.
 */
export const DISAMBIGUATING_DESCRIPTION =
  "RGV Performance Marketing (RGVPM) is a medical aesthetics marketing agency in Harlingen, Texas. It works with med spas and aesthetic practices across the United States and is a separate company from other Rio Grande Valley SEO and marketing firms with similar names.";

/**
 * Cities the agency actively serves across the Rio Grande Valley.
 * Used for schema `areaServed` and the footer "Areas We Serve" links.
 */
export const SERVICE_AREA_CITIES = [
  "Harlingen",
  "McAllen",
  "Brownsville",
  "Edinburg",
  "Mission",
  "Weslaco",
  "San Benito",
  "Pharr",
] as const;

/**
 * Verified external profiles for this business (entity disambiguation / E-E-A-T).
 * These feed schema `sameAs` and the footer social links. AI engines (ChatGPT,
 * Perplexity, Google AI Overviews) rely heavily on these to trust and cite the
 * business as a real entity.
 *
 * TODO(owner): paste the real, live URLs. Leave a value out if the profile
 * doesn't exist yet — only verified URLs should ship here.
 */
export const SOCIAL_PROFILES: string[] = [
  "https://share.google/P2QVUDKeJlWeX0QGX", // Google Business Profile (entity /g/11nc2gcm67)
  "https://www.instagram.com/rgvperformancemarketing/",
  "https://www.facebook.com/people/RGVPM/61572104973174/",
  "https://www.linkedin.com/company/rgv-performance-marketing/",
  "https://www.tiktok.com/@rgvpm", // verified 2026-11-22
  "https://www.youtube.com/@RGVPM", // verified 2026-11-22 (channel renamed from @DerrickTamez)
];

/**
 * The three profiles we actively point people at, in display order, with the
 * handle to show. Kept separate from SOCIAL_PROFILES because that list also
 * carries the Google Business Profile — right for schema `sameAs`, wrong for
 * a "follow us" row. URLs are the same strings, so the two can't drift.
 */
export const SOCIAL_LINKS = [
  {
    name: "Instagram",
    handle: "@rgvperformancemarketing",
    url: "https://www.instagram.com/rgvperformancemarketing/",
  },
  {
    name: "Facebook",
    handle: "RGV Performance Marketing",
    url: "https://www.facebook.com/people/RGVPM/61572104973174/",
  },
  {
    name: "LinkedIn",
    // No "/company/" prefix: with it the handle overflows the card on a
    // 390px phone and gets ellipsed.
    handle: "rgv-performance-marketing",
    url: "https://www.linkedin.com/company/rgv-performance-marketing/",
  },
] as const;

/**
 * Business owner / founder. Once filled, this strengthens E-E-A-T and lets the
 * schema name a real person behind the company.
 */
export const FOUNDER: { name: string; jobTitle?: string } | null = { name: "Derrick Tamez", jobTitle: "Founder & CEO" };

/** Standard business hours. TODO(owner): confirm/adjust to your real hours. */
export const OPENING_HOURS = {
  days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  opens: "08:00",
  closes: "17:00",
} as const;

export const STRIPE_LINKS = {
  /** Website only ($397/mo). /api/checkout?plan=site uses its own payment link. */
  websiteOnly: "https://buy.stripe.com/28E00jcv2gd03dw1cZ7Zu0h",
  /** The Foundation ($899/mo). The old Build the Machine payment link, which charges $899 (Derrick, 2026-12-17). */
  foundation: "https://api.rgvperformancemarketing.com/payment-link/6a25cba371a0aa761e46375b",
} as const;

/**
 * The plans (owner-approved 2026-12-17) — single source of truth for prices on
 * /pricing, pricing schema and llms.txt. Each plan has one job. All are
 * month-to-month with no setup fee; ad spend is never included (Google and
 * Meta bill the client directly).
 */
export const PLANS = [
  {
    id: "foundation",
    name: "The Foundation",
    price: 899,
    job: "Build your base",
    tagline: "The marketing system that grows with you.",
    description:
      "A website that turns visitors into bookings, your Google page and local SEO, CRM & EMR support, and 1 reel a week from your videos. Month-to-month, no setup fee.",
    features: [
      "A website that turns visitors into bookings (we build it, host it, keep it running)",
      "Your Google page set up so people nearby find you (Google Business Profile + local SEO)",
      "CRM & EMR support: we set up and connect the systems you already use",
      "Your phone videos turned into reels people stop scrolling for (1 reel a week; you film, we edit)",
    ],
    youDo: "Run your spa and film a few videos.",
  },
  {
    id: "waitlist",
    name: "The Waitlist",
    price: 2297,
    job: "Bring you new patients",
    tagline: "Everything in The Foundation, plus ads that fill your calendar.",
    description:
      "Everything in The Foundation, plus Facebook and Instagram or Google ads we make and run, new ads every month, follow-up with every lead until they book, and a monthly report on which ads brought in paying patients. Ad spend not included.",
    features: [
      "Everything in The Foundation",
      "Ads on Facebook and Instagram, or Google: we make them and run them",
      "New ads every month so they never go stale",
      "We follow up with every lead until they book",
      "A monthly report that shows which ads brought in paying patients",
    ],
    youDo: "See the new patients.",
  },
  {
    id: "department",
    name: "The Marketing Department",
    price: 2997,
    job: "Run all of your marketing",
    tagline: "A whole marketing team for less than the cost of one hire.",
    description:
      "Everything in The Waitlist, plus ads on Facebook, Instagram and Google, social media we plan, post and answer messages for during business hours, and a strategy call every 2 weeks. Ad spend not included.",
    features: [
      "Everything in The Waitlist",
      "Ads on Facebook, Instagram AND Google",
      "Social media management: we plan, post and answer your messages during business hours",
      "A strategy call every 2 weeks",
    ],
    youDo: "Nothing. We handle it all.",
    bestValue: true,
  },
] as const;

export type PlanId = (typeof PLANS)[number]["id"];

/** Website only: not a plan card, just a line under the plans. The only thing with a build fee. */
export const WEBSITE_ONLY = {
  name: "Website only",
  price: 397,
  description:
    "A custom website built, hosted and maintained for you, plus one inbox for every lead. One-time $399 build fee.",
} as const;

/** One-time build fee. Applies to Website only; the three plans have no setup or build fee. */
export const BUILD_FEE = 399;

/** Plans that add ad spend on top of the monthly price. */
export const PLANS_WITH_AD_SPEND: readonly PlanId[] = ["waitlist", "department"];

/** The one-line difference between the plans (owner's wording). Use wherever a comparison is needed. */
export const PLAN_DIFFERENCE =
  "The Foundation = we build your marketing base. The Waitlist = we bring you new patients. The Marketing Department = we run all of your marketing.";

/** "$1,497" from 1497. */
export const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

/** A plan by id. */
export function plan(id: PlanId) {
  return PLANS.find((p) => p.id === id)!;
}

/** A plan's price by id. */
export function planPrice(id: PlanId): number {
  return plan(id).price;
}

/** The upgrade line, computed so it stays right if a price changes. */
export const UPGRADE_LINE = `For ${usd(planPrice("department") - planPrice("waitlist"))} more than The Waitlist, you get Google ads too and we take social media off your plate.`;

/**
 * Pricing terms in simple words. Every number comes from PLANS / WEBSITE_ONLY /
 * BUILD_FEE. Shared by /pricing, llms.txt and llms-full.txt so they can't disagree.
 */
export const PRICING_TERMS = [
  `Three plans: ${PLANS.map((p) => `${p.name} ${usd(p.price)}/mo`).join(", ")}.`,
  PLAN_DIFFERENCE,
  "Every plan is month-to-month. No contracts. You can switch plans up or down any month.",
  "No setup fees on any plan.",
  "Ad spend is not included. Google and Meta bill it to you directly.",
  `Just need a website? ${WEBSITE_ONLY.name} is ${usd(WEBSITE_ONLY.price)}/mo plus a one-time ${usd(BUILD_FEE)} build fee.`,
  "Already a client? Nothing changes. Your plan and price stay the same.",
] as const;

/** Absolute canonical URL for a given path ("/" or "/services/local-seo"). */
export function canonical(path: string): string {
  return path === "/" ? SITE.url : `${SITE.url}${path}`;
}

/**
 * One business entity for the whole site. Organization and ProfessionalService
 * used to be two nodes with two @ids; they are now one multi-typed node under
 * ORGANIZATION_ID, emitted site-wide from app/layout.tsx so every
 * `{ "@id": ORGANIZATION_ID }` reference on any page resolves.
 * LOCAL_BUSINESS_ID is kept as an alias so existing `provider` refs still point here.
 */
export const ORGANIZATION_ID = `${SITE.url}/#organization`;
export const LOCAL_BUSINESS_ID = ORGANIZATION_ID;
export const WEBSITE_ID = `${SITE.url}/#website`;

/** Stable @ids for the people on /about (Person nodes are fully described there). */
export const PERSON_DERRICK_ID = `${SITE.url}/about#derrick-tamez`;
export const PERSON_KELSEY_ID = `${SITE.url}/about#kelsey-tamez`;

/**
 * The founders' Aesthetic Record background, in Derrick's wording (2026-11-21).
 * Used on /about (copy + Person schema) and llms.txt. Speak well of Aesthetic
 * Record and LeadAR, and never imply a partnership: we are independent.
 */
export const FOUNDER_BACKGROUND = [
  {
    id: PERSON_DERRICK_ID,
    name: "Derrick Tamez",
    role: "Founder & CEO",
    text: "Derrick spent 5 years at Aesthetic Record. He started as a sales specialist, became Sales Operations Manager, and helped launch and grow LeadAR.",
  },
  {
    id: PERSON_KELSEY_ID,
    name: "Kelsey Tamez",
    role: "Co-Founder & Operations Director",
    text: "Kelsey spent 5 years at Aesthetic Record as a training engineer, then a client success coach, then Senior Strategic Account Manager.",
  },
] as const;

/**
 * Independence sentence, verbatim (2026-11-22). Used on /company-facts and on the
 * Aesthetic Record & LeadAR consultant page, paired with AR_TRADEMARKS.
 */
export const AR_INDEPENDENCE_LINE =
  "RGV Performance Marketing is independent and is not affiliated with, endorsed by, or sponsored by Aesthetic Record or LeadAR.";
export const AR_TRADEMARKS = "Aesthetic Record and LeadAR are trademarks of their owners.";


/** Default share card: the output of app/opengraph-image.tsx. */
export const DEFAULT_OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "RGV Performance Marketing — AI & marketing for med spas and aesthetic practices",
};

/**
 * Open Graph + Twitter card metadata for one page, so every page shares with
 * its own title/description and the default image. Spread into a page's
 * `metadata` (a page-level `openGraph` replaces the layout's, so the image
 * has to be set here, not inherited).
 */
export function socialMeta({
  url,
  title,
  description,
  type = "website",
}: {
  url: string;
  title: string;
  description: string;
  type?: "website" | "article";
}) {
  return {
    openGraph: {
      type,
      url,
      title,
      description,
      siteName: SITE.name,
      locale: "en_US",
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
      images: [DEFAULT_OG_IMAGE.url],
    },
  };
}

/** Short Person reference with enough data to stand on its own on any page. */
export function founderRef() {
  return {
    "@type": "Person",
    "@id": PERSON_DERRICK_ID,
    name: FOUNDER?.name ?? "Derrick Tamez",
    jobTitle: FOUNDER?.jobTitle,
    url: canonical("/about"),
  };
}

/** Co-founder reference; the full Person node lives on /about. */
export function cofounderRef() {
  return {
    "@type": "Person",
    "@id": PERSON_KELSEY_ID,
    name: "Kelsey Tamez",
    jobTitle: "Co-Founder & Operations Director",
    url: canonical("/about"),
  };
}

/** People who can be credited as a blog post's author. */
export type PostAuthorName = "Derrick Tamez" | "Kelsey Tamez";

/**
 * Byline data for a blog post author: the schema.org Person reference (same
 * @id as that person's node on /about) plus the portrait for the byline.
 * Defaults to Derrick when a post names no author.
 */
export function postAuthor(name: PostAuthorName = "Derrick Tamez") {
  if (name === "Kelsey Tamez") return { ref: cofounderRef(), photo: "/founders/kelsey.jpg" };
  return { ref: founderRef(), photo: "/founders/derrick.jpg" };
}

/** The single business node (Organization + ProfessionalService). Rendered once, site-wide. */
export function businessSchema() {
  const node: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": ORGANIZATION_ID,
    name: SITE.name,
    alternateName: "RGVPM",
    description: SITE.description,
    disambiguatingDescription: DISAMBIGUATING_DESCRIPTION,
    url: SITE.url,
    email: SITE.email,
    telephone: SITE.phone,
    image: `${SITE.url}/logo.png`,
    logo: `${SITE.url}/brand/rgvpm-badge.png`,
    priceRange: "$$",
    currenciesAccepted: "USD",
    knowsLanguage: ["en", "es"],
    areaServed: [
      { "@type": "Country", name: "United States" },
      ...SERVICE_AREA_CITIES.map((name) => ({ "@type": "City", name })),
      { "@type": "AdministrativeArea", name: "Rio Grande Valley" },
    ],
    knowsAbout: [
      "Med spa marketing",
      "Aesthetic practice marketing",
      "Med spa websites",
      "Local SEO",
      "Google Business Profile",
      "Google Ads and Meta ads",
      "AI lead follow-up and automation",
      "Aesthetic Record and LeadAR",
    ],
    slogan: "AI & Marketing Agency",
    foundingDate: "2026",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Harlingen",
      addressRegion: "TX",
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE.geo.latitude,
      longitude: SITE.geo.longitude,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: OPENING_HOURS.days,
        opens: OPENING_HOURS.opens,
        closes: OPENING_HOURS.closes,
      },
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: SITE.phone,
      email: SITE.email,
      availableLanguage: ["English", "Spanish"],
    },
    potentialAction: {
      "@type": "ReserveAction",
      target: SITE.bookingUrl,
      name: "Book a Free Call",
    },
  };

  if (SOCIAL_PROFILES.length > 0) node.sameAs = SOCIAL_PROFILES;
  if (FOUNDER) node.founder = [founderRef(), cofounderRef()];
  node.employee = [{ "@id": PERSON_DERRICK_ID }, { "@id": PERSON_KELSEY_ID }];
  return node;
}

/** WebSite entity — establishes the site for AI/search and sitelinks. */
export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE.url,
    name: SITE.name,
    alternateName: "RGVPM",
    description: SITE.description,
    inLanguage: "en-US",
    publisher: { "@id": ORGANIZATION_ID },
  };
}

/**
 * Offer catalog for /pricing: the three plans plus Website only, built only
 * from PLANS / WEBSITE_ONLY. Nothing here may introduce a price they lack.
 */
export function pricingSchema() {
  const url = canonical("/pricing");
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: "AI & marketing plans for med spas and aesthetic practices",
    serviceType: "Website, local SEO, advertising and marketing automation",
    url,
    provider: { "@id": ORGANIZATION_ID },
    areaServed: [
      { "@type": "AdministrativeArea", name: "Rio Grande Valley" },
      { "@type": "Country", name: "United States" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Monthly plans (month-to-month)",
      itemListElement: [...PLANS, WEBSITE_ONLY].map((p) => ({
        "@type": "Offer",
        name: p.name,
        description: p.description,
        url,
        price: p.price,
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
        seller: { "@id": ORGANIZATION_ID },
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: p.price,
          priceCurrency: "USD",
          unitCode: "MON",
          unitText: "month",
          billingDuration: 1,
        },
      })),
    },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: canonical(item.path),
    })),
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/** ItemList of services for the /services hub — signals the catalog to crawlers. */
export function serviceListSchema(services: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${SITE.name} — Digital Marketing Services`,
    itemListElement: services.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: s.name,
      url: canonical(s.path),
    })),
  };
}
