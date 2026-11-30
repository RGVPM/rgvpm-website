/**
 * The free tools hub (/free-tools) and its four email-gated templates.
 *
 * One list feeds the hub cards, each template page's metadata and hero,
 * the "more free tools" cross-links, the sitemap and llms.txt, so a title
 * changed here changes everywhere.
 *
 * Copy rules for every template (Derrick, 2026-11-29): short sentences,
 * everyday words, no em dashes, no italics, no prices of ours (link
 * /pricing), no invented stats or fake people, [brackets] for anything the
 * spa fills in, and medical answers are frameworks for the medical director
 * to approve, not medical advice.
 */

export const FREE_TOOLS_PATH = "/free-tools";

export type FreeTemplateSlug =
  | "treatment-page-template"
  | "patient-faq-list"
  | "review-request-texts"
  | "google-business-profile-checklist";

export interface FreeTemplate {
  slug: FreeTemplateSlug;
  /** Page H1 and card title. */
  title: string;
  /** <title> tag (the layout appends the site name). */
  metaTitle: string;
  description: string;
  /** Hero subtitle. */
  subtitle: string;
  /** Hub card text. */
  card: string;
  /** Short label for cross-links. */
  short: string;
}

export const FREE_TEMPLATES: FreeTemplate[] = [
  {
    slug: "treatment-page-template",
    title: "Med Spa Treatment Page Template",
    metaTitle: "Med Spa Treatment Page Template (Free)",
    description:
      "A free fill-in blueprint for a med spa treatment page: what to write in each section, why it matters for Google and AI answers, and a Botox example.",
    subtitle:
      "A section-by-section blueprint for one treatment page. Each part says what to write, why it matters for Google and AI answers, and shows a Botox example you can copy.",
    card: "The section-by-section blueprint for a treatment page that Google and AI tools can read, with a Botox example to copy.",
    short: "Treatment page template",
  },
  {
    slug: "patient-faq-list",
    title: "20 Patient FAQs Every Med Spa Site Needs",
    metaTitle: "20 Patient FAQs Every Med Spa Website Needs (Free)",
    description:
      "The 20 questions med spa patients ask before they book, in their own words, with what a good answer must include and a fill-in answer to copy.",
    subtitle:
      "The questions patients type before they book, what a good answer must include, and a fill-in answer for each one you can copy onto your site.",
    card: "The 20 questions patients ask before they book, with what each answer needs and a fill-in answer to copy.",
    short: "20 patient FAQs",
  },
  {
    slug: "review-request-texts",
    title: "Review Request Texts That Get Replies",
    metaTitle: "Med Spa Review Request Texts and Scripts (Free)",
    description:
      "Free review request texts for med spas: same-day text, follow-up, front desk script, QR card, email and HIPAA-safe reply templates, with timing tips.",
    subtitle:
      "Copy-ready texts, a front desk script, QR card wording and reply templates that keep you inside Google's rules and patient privacy.",
    card: "Texts, a front desk script, QR card wording and HIPAA-safe reply templates for Google reviews.",
    short: "Review request texts",
  },
  {
    slug: "google-business-profile-checklist",
    title: "Google Business Profile Checklist for Med Spas",
    metaTitle: "Google Business Profile Checklist for Med Spas (Free)",
    description:
      "A free 40-point Google Business Profile checklist for med spas: categories, services, booking link, photos, reviews, posts and a monthly check. Saves as you go.",
    subtitle:
      "40 checks for your Google profile, grouped from setup to a monthly review. Tick them off as you go. Your progress saves on this device.",
    card: "40 checks for your Google profile, from categories and photos to reviews. Tick them off and your progress saves.",
    short: "Google Business Profile checklist",
  },
];

export const templatePath = (slug: FreeTemplateSlug) => `${FREE_TOOLS_PATH}/${slug}`;

export function getTemplate(slug: FreeTemplateSlug): FreeTemplate {
  const t = FREE_TEMPLATES.find((x) => x.slug === slug);
  if (!t) throw new Error(`Unknown free template: ${slug}`);
  return t;
}

/** The two free tools that live outside /free-tools. */
export const OTHER_FREE_TOOLS = [
  {
    path: "/scanrank",
    title: "ScanRank: AI Readiness Score",
    short: "ScanRank AI readiness score",
    card: "A free score out of 100 on whether Google and AI tools can find and read your website, with a fix for each check.",
  },
  {
    path: "/med-spa-ad-checker",
    title: "Med Spa Ad Checker",
    short: "Med Spa Ad Checker",
    card: "Paste a Facebook or Instagram ad and see if it breaks Meta's rules for med spa ads, with how to fix it.",
  },
];
