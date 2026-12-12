import Link from "next/link";
import { Section } from "@/components/home/Primitives";

/**
 * What we run for a client, told as "the hats" from the social carousel:
 * every job an owner is expected to do, and the one we take off them.
 * Six cells in one hairline grid (number, title, subline, text, link), so
 * the section reads as one idea instead of six separate cards.
 *
 * Every card is a real link into the services tree, so the homepage keeps
 * its internal links. The SEO card carries our own #1 Google ranking for
 * "seo harlingen" (Semrush, Sept 2026).
 *
 * Desktop: 3 columns. 2 under 1024px, 1 under 640px (.rg-pro-grid).
 */
const HATS: {
  hat: string;
  sub: string;
  text: string;
  href: string;
  cta: string;
}[] = [
  {
    hat: "Web Designer",
    sub: "+ website & portfolio",
    text: "Custom websites and portfolios, live in 8 to 10 days. We host it, update it and keep the Book button where customers see it.",
    href: "/services/website-design",
    cta: "Website design",
  },
  {
    hat: "SEO Specialist",
    sub: "+ Google & AI search",
    text: "Local SEO and your Google Business Profile, so you show up first. Our own site ranks #1 for “seo harlingen.”",
    href: "/services/local-seo",
    cta: "Local SEO",
  },
  {
    hat: "Retention Specialist",
    sub: "+ lead management",
    text: "Every lead in one inbox, with follow-up, reminders and rebooking texts that bring clients back.",
    href: "/services/lead-management",
    cta: "Lead management",
  },
  {
    hat: "Page Designer",
    sub: "+ events, specials & services",
    text: "A landing page for every event, special and new service, branded to you, so it doesn’t get buried in your feed.",
    href: "/services/website-design",
    cta: "Landing pages",
  },
  {
    hat: "Social Media Manager",
    sub: "+ content creator",
    text: "Content shoots, edited reels, branded posts and a monthly newsletter, so past clients remember who to call.",
    href: "/services/social-media-newsletter",
    cta: "Social & newsletters",
  },
  {
    hat: "Ads Manager",
    sub: "+ Google & Meta ads",
    text: "We build, run and tune the campaigns. You see what every dollar brought in.",
    href: "/services/paid-advertising",
    cta: "Paid advertising",
  },
];

export default function Capabilities() {
  return (
    <Section background="#fff" labelledBy="capabilities-heading">
      <div className="rg-container">
        <header className="rg-pro-head rg-reveal">
          <div>
            <p className="rg-pro-kicker">As a med spa owner, you&rsquo;re expected to be a&hellip;</p>
            <h2 id="capabilities-heading" className="rg-pro-h2">
              Six jobs you didn&rsquo;t sign up for.{" "}
              <span className="rg-pro-dim">We&rsquo;ll wear the hats.</span>
            </h2>
          </div>
          <p className="rg-pro-sub">
            One team runs your website, Google, follow-up, content and ads, so you can get back to
            your clients.
          </p>
        </header>

        <ul className="rg-pro-grid">
          {HATS.map((h, i) => (
            <li key={h.hat} className="rg-reveal">
              <Link href={h.href} className="rg-pro-cell">
                <span className="rg-pro-num">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="rg-pro-h3">{h.hat}</h3>
                <p className="rg-pro-cell-sub">{h.sub}</p>
                <p className="rg-pro-cell-text">{h.text}</p>
                <span className="rg-pro-more">
                  {h.cta} <span aria-hidden="true">→</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <Link href="/services" className="rg-pro-link">
          See every service we offer <span aria-hidden="true">→</span>
        </Link>
      </div>
    </Section>
  );
}
