import Link from "next/link";
import FreeTemplatePage, { templateMetadata } from "@/components/FreeTemplatePage";
import GbpChecklist from "@/components/GbpChecklist";
import { getTemplate, templatePath } from "@/lib/freeTemplates";
import { GBP_TOTAL } from "@/lib/gbpChecklist";

const SLUG = "google-business-profile-checklist" as const;
export const metadata = templateMetadata(SLUG);

const t = getTemplate(SLUG);

const faqs = [
  {
    q: "What is the best Google Business Profile category for a med spa?",
    a: "Use \"Medical spa\" as the primary category. Add secondary categories only for services you really offer, like \"Skin care clinic,\" \"Laser hair removal service\" or \"Facial spa.\"",
  },
  {
    q: "Can I add keywords like \"Botox\" to my business name on Google?",
    a: "No. Google's rules say the name must match your real business name. Adding treatments or a city to the name can get the profile suspended. Put treatments in your services, description and posts instead.",
  },
  {
    q: "How often should a med spa post on Google Business Profile?",
    a: "Once a week is a good rhythm. Share an offer, an event, a new treatment or a team update, with a real photo and a button that links to the right page.",
  },
  {
    q: "Where does my progress save?",
    a: "Your checkmarks save in this browser on this device. Nothing is sent to us. If you clear your browser data or switch devices, the checklist starts fresh.",
  },
];

export default function GbpChecklistPage() {
  return (
    <FreeTemplatePage
      slug={SLUG}
      faqs={faqs}
      howTo={[
        <>
          Open your Google Business Profile in another tab. Sign in to the Google account that manages it, then search
          your spa&apos;s name on Google or go to business.google.com.
        </>,
        `Work top to bottom. Tick each box when it's done. Your progress saves on this device, so you can stop and come back.`,
        "Tap \"Why this matters\" on any line for the reason and a tip.",
        <>
          For the review lines, use the{" "}
          <Link href={templatePath("review-request-texts")} className="rg-text-link">review request texts</Link>.
        </>,
        `Run the last group, the monthly check, on the first of every month.`,
      ]}
    >
      <h2 className="rg-display ft-h2">The {GBP_TOTAL}-Point Checklist</h2>
      <p className="ft-intro">
        Grouped from setup to a monthly check. Each line is one thing to look at or fix on your profile.
      </p>
      <GbpChecklist slug={SLUG} title={t.title} />
    </FreeTemplatePage>
  );
}
