import Link from "next/link";
import FreeTemplatePage, { templateMetadata } from "@/components/FreeTemplatePage";
import FreeTemplateGate from "@/components/FreeTemplateGate";
import CopyBlock from "@/components/CopyBlock";
import { getTemplate, templatePath } from "@/lib/freeTemplates";

const SLUG = "review-request-texts" as const;
export const metadata = templateMetadata(SLUG);

interface Script {
  title: string;
  when: string;
  copy: { label: string; text: string }[];
  tip?: string;
}

const FREE_SCRIPTS: Script[] = [
  {
    title: "Same-day text",
    when: "Send 2 to 3 hours after the visit. The visit is fresh and they're usually home by then.",
    copy: [
      {
        label: "Same-day text",
        text: "Hi [First name], it's [Your name] at [Spa Name]. Thanks for coming in today! Would you leave us a quick Google review? It takes about a minute: [review link]\n\nIf you're comfortable, mention the treatment you had. It helps other people find us. Reply STOP to opt out.",
      },
    ],
  },
  {
    title: "Front desk ask at checkout",
    when: "Say it to every patient while they pay. Same words for everyone.",
    copy: [
      {
        label: "Front desk script",
        text: "Before you go, can I ask a quick favor? We ask every patient to leave us a Google review. It's how new patients find us. Would you be open to it?\n\n[If yes, and they've agreed to texts:] Great, I'll text you the link right now so it's easy. If you're comfortable, mention the treatment you had today.\n\n[If no:] No problem at all. Thanks for coming in!",
      },
    ],
    tip: "Only text the link if the patient has agreed to get texts from you. If not, hand them the QR card instead.",
  },
];

const LOCKED_SCRIPTS: Script[] = [
  {
    title: "Follow-up text, 3 days later",
    when: "Only if they haven't left a review yet. Check your new reviews first. Send it once, then stop.",
    copy: [
      {
        label: "Follow-up text",
        text: "Hi [First name], [Your name] from [Spa Name] here. Just a quick note in case you missed our last text. If you have a minute, we'd love your Google review: [review link]\n\nThank you! Reply STOP to opt out.",
      },
    ],
  },
  {
    title: "After a results check or touch-up",
    when: "For neuromodulators like Botox, the results check at about 2 weeks is a good time, since results are full by then.",
    copy: [
      {
        label: "Results check text",
        text: "Hi [First name], it's [Your name] at [Spa Name]. It was good to see you at your follow-up today. If you have a minute, would you share how your visit went on Google? [review link]\n\nMentioning the treatment helps others find us, if you're comfortable. Reply STOP to opt out.",
      },
    ],
  },
  {
    title: "Text for a regular or member",
    when: "For patients who have been coming for a while and have never left a review.",
    copy: [
      {
        label: "Regular or member text",
        text: "Hi [First name], it's [Your name] at [Spa Name]. You've been coming to see us for a while, and we're thankful for you. Would you help other people find us by leaving a Google review? [review link]\n\nEven one or two sentences helps. Reply STOP to opt out.",
      },
    ],
  },
  {
    title: "QR card for the front desk",
    when: "Print it on a small card or stand for the checkout counter. The QR code should open your Google review link.",
    copy: [
      {
        label: "QR card wording",
        text: "How was your visit?\nTell us on Google. It takes about a minute.\n\n[QR code to your review link]\nPoint your phone camera here.\n\n[Spa Name]",
      },
    ],
    tip: "\"How was your visit?\" is on purpose. It asks for any review, not only good ones, which keeps you inside Google's rules.",
  },
  {
    title: "Email version",
    when: "For patients who prefer email, or who haven't agreed to texts. Send the same day or the next morning.",
    copy: [
      { label: "Email subject", text: "A quick favor from [Spa Name]" },
      {
        label: "Email body",
        text: "Hi [First name],\n\nThank you for choosing [Spa Name].\n\nWould you take a minute to leave us a Google review? Your words help other people find us and decide if we're the right fit.\n\nLeave a review: [review link]\n\nIf you're comfortable, mention the treatment you had.\n\nThank you,\n[Your name]\n[Spa Name] | [phone]",
      },
    ],
  },
];

const REPLIES: { label: string; text: string }[] = [
  {
    label: "Reply to a 5-star review",
    text: "Thank you so much for taking the time to leave a review. Kind words like these mean a lot to our whole team.\n[Your name], [Spa Name]",
  },
  {
    label: "Reply to a 5-star review (second version)",
    text: "We're so glad you took a moment to share this. Thank you for the kind words!\n[Your name], [Spa Name]",
  },
  {
    label: "Reply to a review that names a treatment",
    text: "Thank you for sharing this. We really appreciate you taking the time.\n[Your name], [Spa Name]",
  },
  {
    label: "Reply to a negative review",
    text: "Thank you for your feedback. We take every comment seriously. To protect privacy, we can't discuss anyone's care in a public post. Please call [Name, title] at [phone] so we can talk directly.\n[Spa Name]",
  },
];

function ScriptBlock({ s, n }: { s: Script; n: number }) {
  return (
    <div className="ft-block">
      <span className="ft-kicker">Script {String(n).padStart(2, "0")}</span>
      <h3>{s.title}</h3>
      <p><strong>When:</strong> {s.when}</p>
      {s.copy.map((c) => (
        <CopyBlock key={c.label} label={c.label} text={c.text} />
      ))}
      {s.tip && <p style={{ marginTop: 12 }}><strong>Tip:</strong> {s.tip}</p>}
    </div>
  );
}

const t = getTemplate(SLUG);

const faqs = [
  {
    q: "When is the best time to ask a med spa patient for a review?",
    a: "Ask in person at checkout, then text the link 2 to 3 hours after the visit. For Botox and other neuromodulators, the results check at about 2 weeks is another good time. Send one follow-up 3 days later if they haven't left one, then stop.",
  },
  {
    q: "Can I offer a discount or gift for a Google review?",
    a: "No. Google bans offering anything in return for a review, including discounts, gifts, raffle entries and points. That's true even if you only ask for an honest review.",
  },
  {
    q: "What is review gating?",
    a: "Review gating is asking patients if they were happy first and only sending the review link to the happy ones. Google bans it. Ask every patient the same way.",
  },
  {
    q: "How do I reply to a review without breaking HIPAA?",
    a: "Never confirm the person is a patient, and never mention their treatment, visit or results in a public reply, even if they mentioned it first. Thank them in general words, or ask them to call you so you can talk in private.",
  },
];

export default function ReviewRequestTexts() {
  return (
    <FreeTemplatePage
      slug={SLUG}
      faqs={faqs}
      howTo={[
        <>
          Get your Google review link. Sign in to the Google account that manages your profile, search your spa&apos;s
          name on Google (or open business.google.com) and click <strong>Ask for reviews</strong> (on some screens it
          says <strong>Get more reviews</strong>). Copy the short link and test it on your phone.
        </>,
        "Copy a script, fill in every [bracket] and paste in your review link.",
        "Ask every patient, the same way, every time. A steady flow of reviews beats a burst once a year.",
        "Reply to every review within 2 days, using the reply templates at the bottom.",
        <>
          Check your profile while you&apos;re at it with the{" "}
          <Link href={templatePath("google-business-profile-checklist")} className="rg-text-link">
            Google Business Profile checklist
          </Link>
          .
        </>,
      ]}
    >
      <FreeTemplateGate
        slug={SLUG}
        title={t.title}
        lockedCount="5 more scripts, the timing tips and the HIPAA-safe reply templates"
        free={
          <>
            <h2 className="rg-display ft-h2">The Scripts</h2>
            <div className="ft-block" style={{ borderTop: "4px solid var(--orange)" }}>
              <span className="ft-kicker">Read this first</span>
              <h3>The rules that keep your reviews safe</h3>
              <ul>
                <li><strong>No rewards.</strong> Google bans offering anything for a review: no discounts, gifts, raffles or points.</li>
                <li><strong>No review gating.</strong> Google bans asking &quot;were you happy?&quot; first and only sending the link to happy patients. Ask everyone the same way.</li>
                <li><strong>Texts need consent.</strong> Only text patients who agreed to get texts from you. Keep &quot;Reply STOP to opt out&quot; and honor it.</li>
                <li><strong>HIPAA in public replies.</strong> Never confirm someone is a patient. Never mention their treatment, visit or results, even if they did.</li>
                <li><strong>No fake reviews.</strong> Don&apos;t write reviews for patients, and don&apos;t have staff review the spa.</li>
              </ul>
            </div>
            {FREE_SCRIPTS.map((s, i) => (
              <ScriptBlock key={s.title} s={s} n={i + 1} />
            ))}
          </>
        }
        locked={
          <>
            {LOCKED_SCRIPTS.map((s, i) => (
              <ScriptBlock key={s.title} s={s} n={i + 1 + FREE_SCRIPTS.length} />
            ))}

            <h2 className="rg-display ft-group-title">Timing Tips</h2>
            <div className="ft-block">
              <ul>
                <li><strong>Ask in person first.</strong> A face-to-face ask at checkout, followed by the text, gives the patient two easy chances to say yes.</li>
                <li><strong>Text 2 to 3 hours after the visit.</strong> Soon enough that the visit is fresh, late enough that they&apos;re not still driving.</li>
                <li><strong>One follow-up, 3 days later.</strong> Then stop. More than that starts to feel like pressure.</li>
                <li><strong>Use the results check.</strong> For neuromodulators, results are full at about 2 weeks, which makes that visit a natural time to ask.</li>
                <li><strong>Send between 9 a.m. and 8 p.m.</strong> in the patient&apos;s time zone.</li>
                <li><strong>Ask for the treatment by name.</strong> When patients mention the treatment they had, it can help Google connect your spa to that treatment. Ask, never write it for them.</li>
              </ul>
            </div>

            <h2 className="rg-display ft-group-title">How to Reply to Reviews</h2>
            <p className="ft-intro">
              Reply to every review within 2 days. Keep replies short and general. Don&apos;t repeat the treatment or
              anything about the visit, even when the patient brings it up.
            </p>
            <div className="ft-block">
              {REPLIES.map((r) => (
                <CopyBlock key={r.label} label={r.label} text={r.text} />
              ))}
              <p style={{ marginTop: 14 }}><strong>Never write things like:</strong></p>
              <ul>
                <li>&quot;So glad your lip filler turned out well!&quot; (confirms they are a patient and names a treatment)</li>
                <li>&quot;We don&apos;t see you in our records.&quot; (tells the public who is and isn&apos;t a patient)</li>
                <li>&quot;As we talked about at your visit...&quot; (confirms a visit)</li>
              </ul>
            </div>
          </>
        }
      />
    </FreeTemplatePage>
  );
}
