import Link from "next/link";
import Image from "next/image";
import { SITE } from "@/lib/site";

/**
 * Closing section: a navy panel set into the page (so it doesn't run
 * straight into the navy footer), with the team's faces so the last thing
 * a visitor sees is real people. Add a photo here when a new team member's
 * headshot is ready.
 *
 * One dominant CTA, same label as the nav and hero ("Book with us!"), with
 * pricing, phone, and email as secondary paths. No countdowns, no
 * manufactured scarcity.
 */
const REASSURANCE = ["Month-to-month, cancel anytime", "New site live in 8 to 10 days", "No long-term contracts"];

const FOUNDERS = [
  { src: "/founders/anthony.jpg", alt: "Anthony Lopez" },
  { src: "/founders/derrick.jpg", alt: "Derrick Tamez" },
  { src: "/founders/kelsey.jpg", alt: "Kelsey Tamez" },
];

export default function FinalCta() {
  return (
    <section aria-labelledby="final-cta-heading" className="rg-pro-close-wrap">
      <div className="rg-container">
        <div className="rg-pro-close">
          <div className="rg-pro-faces">
            {FOUNDERS.map((f) => (
              <span key={f.src} className="rg-pro-face">
                <Image src={f.src} alt={f.alt} fill sizes="56px" style={{ objectFit: "cover", objectPosition: "50% 18%" }} />
              </span>
            ))}
          </div>
          <p className="rg-pro-close-kicker">A real person on our team, not a call center.</p>

          <h2 id="final-cta-heading" className="rg-pro-h2 rg-pro-h2--dark rg-pro-close-title">
            Ready to grow your practice?
          </h2>
          <p className="rg-pro-close-lede">
            Tell us what you&rsquo;re trying to grow. We&rsquo;ll map out the plan on a quick call and can
            have your new site live in as little as 8 to 10 days.
          </p>

          <div className="rg-pro-actions">
            <a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer" className="rg-btn rg-pro-cta">
              Book with us! <span aria-hidden="true">→</span>
            </a>
            <Link href="/pricing" className="rg-pro-ghost rg-pro-ghost--dark">
              View plans &amp; pricing
            </Link>
          </div>

          <ul className="rg-reassure">
            {REASSURANCE.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>

          <div className="rg-pro-close-contact">
            <a href={`tel:${SITE.phone}`}>{SITE.phoneHuman}</a>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <Link href="/contact">
              Contact us <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
