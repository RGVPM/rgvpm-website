"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import Script from "next/script";
import { SITE } from "@/lib/site";
import { track } from "@/lib/track";

/**
 * The /growth-plan survey: one question per step, then a gate.
 *
 *   owner / partner / manager -> "Last step: pick a time" + the GHL calendar
 *   staff                     -> "Send this to your owner" (share / copy link)
 *   patient                   -> polite "this page is for practice owners"
 *                                (asked nothing else, nothing is sent)
 *
 * Submissions go two ways at once, like the /daily-vitals waitlist:
 *   1. Netlify Forms, form "growth-plan" (registered in public/__forms.html;
 *      every field name here must be listed there or Netlify drops it).
 *   2. /api/growth-plan/lead, which upserts the contact in GHL with tags and
 *      writes the answers as a note.
 * The visitor moves to the gate whatever happens to either request.
 *
 * Meta: ViewContent once on mount; Lead only for qualified roles, with an
 * eventID that also rides along to both destinations for later dedup.
 * Schedule fires from the GHL calendar itself, so it isn't fired here.
 */

const FORM_NAME = "growth-plan";
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;
const QUALIFIED = ["owner", "partner", "manager"];
const BOOKING_ID = "gp-booking-rgvpmdiscoverycall";

const ROLES = [
  { value: "owner", label: "Owner" },
  { value: "partner", label: "Partner" },
  { value: "manager", label: "Practice manager" },
  { value: "staff", label: "Staff / front desk" },
  { value: "patient", label: "Patient" },
] as const;

const PROVIDERS = ["Just me", "2–3", "4–6", "7+"] as const;

const TREATMENTS = [
  "Tox",
  "Filler",
  "Laser hair removal",
  "Facials & peels",
  "Microneedling",
  "Skin tightening",
  "Body contouring",
  "Weight loss",
  "Hormones",
  "IV therapy",
] as const;

type Answers = {
  role: string;
  website: string;
  providers: string;
  treatments: string[];
  city: string;
};

type Step = "role" | "website" | "providers" | "treatments" | "city" | "contact" | "book" | "staff" | "patient";
const QUESTION_STEPS: Step[] = ["role", "website", "providers", "treatments", "city", "contact"];

function attribution(): Record<string, string> {
  const params = new URLSearchParams(window.location.search);
  const out: Record<string, string> = {
    landing_page: (window.location.pathname + window.location.search).slice(0, 500),
    referrer: document.referrer.slice(0, 500),
    ref: (params.get("ref") ?? "").slice(0, 80),
  };
  for (const k of UTM_KEYS) out[k] = (params.get(k) ?? "").slice(0, 150);
  return out;
}

function newEventId(): string {
  try {
    return crypto.randomUUID();
  } catch {
    return `gp-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  }
}

export default function GrowthPlanFlow() {
  const [step, setStep] = useState<Step>("role");
  const [a, setA] = useState<Answers>({ role: "", website: "", providers: "", treatments: [], city: "" });
  const [contact, setContact] = useState({ first: "", last: "", email: "", phone: "" });
  const [sending, setSending] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const viewed = useRef(false);
  const firstRender = useRef(true);

  useEffect(() => {
    if (viewed.current) return;
    viewed.current = true;
    track("ViewContent", { content_name: "Growth Plan" });
  }, []);

  // Move focus to the new question (and keep it in view on phones) on every
  // step change after the first, so keyboard and screen-reader users follow along.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const el = cardRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top;
    if (top < 0 || top > window.innerHeight * 0.4) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    el.querySelector<HTMLElement>("[data-autofocus]")?.focus({ preventScroll: true });
  }, [step]);

  const qIndex = QUESTION_STEPS.indexOf(step);
  const go = (s: Step) => setStep(s);
  const back = () => qIndex > 0 && go(QUESTION_STEPS[qIndex - 1]);

  function pickRole(role: string) {
    setA((p) => ({ ...p, role }));
    go(role === "patient" ? "patient" : "website");
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    const form = e.currentTarget;
    const fd = new FormData(form);
    const qualified = QUALIFIED.includes(a.role);
    const eventId = newEventId();

    const fields: Record<string, string> = {
      role: a.role,
      website: a.website,
      providers: a.providers,
      treatments: a.treatments.join(", "),
      city: a.city,
      first_name: contact.first.trim(),
      last_name: contact.last.trim(),
      email: contact.email.trim(),
      phone: contact.phone.trim(),
      sms_consent: fd.get("sms_consent") === "yes" ? "yes" : "no",
      qualified: qualified ? "yes" : "no",
      event_id: qualified ? eventId : "",
      hp_gp: String(fd.get("hp_gp") ?? ""),
      ...attribution(),
    };

    if (qualified && !fields.hp_gp) track("Lead", { content_name: "Growth Plan" }, { eventID: eventId });

    const body = new URLSearchParams({ "form-name": FORM_NAME, ...fields });
    // Neither request may block the visitor: wait at most a few seconds, then move on.
    await Promise.race([
      Promise.allSettled([
        fetch("/__forms.html", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: body.toString(),
        }),
        fetch("/api/growth-plan/lead", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(fields),
          keepalive: true,
        }),
      ]),
      new Promise((r) => setTimeout(r, 4000)),
    ]);

    setSending(false);
    go(qualified ? "book" : "staff");
  }

  return (
    <div className="gp-card" ref={cardRef} id="gp-survey">
      {qIndex >= 0 && (
        <div className="gp-progress">
          <div className="gp-progress-top">
            <span className="gp-mono">
              Question {qIndex + 1} of {QUESTION_STEPS.length}
            </span>
            {qIndex > 0 && (
              <button type="button" className="gp-back" onClick={back}>
                <span aria-hidden="true">←</span> Back
              </button>
            )}
          </div>
          <div className="gp-bar" aria-hidden="true">
            <span style={{ width: `${((qIndex + 1) / QUESTION_STEPS.length) * 100}%` }} />
          </div>
        </div>
      )}

      {step === "role" && (
        <Question title="Which best describes you?" hint="Answer 6 quick questions to see if a free Growth Plan Call is a fit.">
          <div className="gp-options" role="group" aria-label="Your role">
            {ROLES.map((r, i) => (
              <button
                key={r.value}
                type="button"
                className={`gp-option${a.role === r.value ? " is-on" : ""}`}
                onClick={() => pickRole(r.value)}
                {...(i === 0 ? { "data-autofocus": true } : {})}
              >
                {r.label}
              </button>
            ))}
          </div>
        </Question>
      )}

      {step === "website" && (
        <TextStep
          title="What's your website or Instagram?"
          hint="We use it to build your homepage preview before the call."
          label="Website or Instagram handle"
          placeholder="yourspa.com or @yourspa"
          value={a.website}
          autoComplete="url"
          onChange={(v) => setA((p) => ({ ...p, website: v }))}
          onNext={() => go("providers")}
        />
      )}

      {step === "providers" && (
        <Question title="How many providers do you have?" hint="Injectors, nurses, aestheticians: anyone who sees patients.">
          <div className="gp-options gp-options--grid" role="group" aria-label="Number of providers">
            {PROVIDERS.map((p, i) => (
              <button
                key={p}
                type="button"
                className={`gp-option${a.providers === p ? " is-on" : ""}`}
                onClick={() => {
                  setA((x) => ({ ...x, providers: p }));
                  go("treatments");
                }}
                {...(i === 0 ? { "data-autofocus": true } : {})}
              >
                {p}
              </button>
            ))}
          </div>
        </Question>
      )}

      {step === "treatments" && (
        <Question title="What are your top 3 treatments?" hint={`Pick up to 3. ${a.treatments.length} of 3 picked.`}>
          <div className="gp-chips" role="group" aria-label="Top treatments">
            {TREATMENTS.map((t, i) => {
              const on = a.treatments.includes(t);
              const full = !on && a.treatments.length >= 3;
              return (
                <button
                  key={t}
                  type="button"
                  aria-pressed={on}
                  disabled={full}
                  className={`gp-chip${on ? " is-on" : ""}`}
                  onClick={() =>
                    setA((x) => ({
                      ...x,
                      treatments: on ? x.treatments.filter((y) => y !== t) : [...x.treatments, t].slice(0, 3),
                    }))
                  }
                  {...(i === 0 ? { "data-autofocus": true } : {})}
                >
                  {on && <span aria-hidden="true">✓ </span>}
                  {t}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            className="gp-btn gp-next"
            disabled={a.treatments.length === 0}
            onClick={() => go("city")}
          >
            Next <span aria-hidden="true">→</span>
          </button>
        </Question>
      )}

      {step === "city" && (
        <TextStep
          title="Where is your practice?"
          hint="City and state."
          label="City and state"
          placeholder="San Antonio, TX"
          value={a.city}
          autoComplete="address-level2"
          onChange={(v) => setA((p) => ({ ...p, city: v }))}
          onNext={() => go("contact")}
        />
      )}

      {step === "contact" && (
        <Question
          title="Where should we send your plan?"
          hint={
            QUALIFIED.includes(a.role)
              ? "Next you'll pick a time for your free 30-minute call."
              : "We'll keep your answers so your owner can pick up where you left off."
          }
        >
          <form name={FORM_NAME} onSubmit={submit} className="gp-form">
            {/* Honeypot: off-screen, not display:none, so bots still fill it. */}
            <p className="gp-hp" aria-hidden="true">
              <label>
                Leave this empty <input name="hp_gp" tabIndex={-1} autoComplete="off" />
              </label>
            </p>
            <div className="gp-row">
              <Field label="First name" id="gp-first">
                <input
                  id="gp-first"
                  required
                  maxLength={60}
                  autoComplete="given-name"
                  value={contact.first}
                  onChange={(e) => setContact((c) => ({ ...c, first: e.target.value }))}
                  data-autofocus
                />
              </Field>
              <Field label="Last name" id="gp-last">
                <input
                  id="gp-last"
                  required
                  maxLength={60}
                  autoComplete="family-name"
                  value={contact.last}
                  onChange={(e) => setContact((c) => ({ ...c, last: e.target.value }))}
                />
              </Field>
            </div>
            <Field label="Email" id="gp-email">
              <input
                id="gp-email"
                type="email"
                required
                maxLength={254}
                autoComplete="email"
                inputMode="email"
                autoCapitalize="none"
                spellCheck={false}
                value={contact.email}
                onChange={(e) => setContact((c) => ({ ...c, email: e.target.value }))}
              />
            </Field>
            <Field label="Mobile phone" id="gp-phone">
              <input
                id="gp-phone"
                type="tel"
                required
                maxLength={30}
                autoComplete="tel"
                inputMode="tel"
                pattern="[0-9\(\)\+\-\.\s]{7,}"
                title="A phone number, like (210) 555-0123"
                value={contact.phone}
                onChange={(e) => setContact((c) => ({ ...c, phone: e.target.value }))}
              />
            </Field>
            <label className="gp-check">
              <input type="checkbox" name="sms_consent" value="yes" />
              <span>
                OK to text me about my call <span className="gp-opt">(optional)</span>
              </span>
            </label>
            <button type="submit" className="gp-btn" disabled={sending}>
              {sending ? (
                "Sending…"
              ) : QUALIFIED.includes(a.role) ? (
                <>
                  Pick my call time <span aria-hidden="true">→</span>
                </>
              ) : (
                <>
                  Continue <span aria-hidden="true">→</span>
                </>
              )}
            </button>
            <p className="gp-fine">
              We only use this to set up your call. No spam. See our{" "}
              <Link href="/privacy" className="gp-link">
                privacy policy
              </Link>
              .
            </p>
          </form>
        </Question>
      )}

      {step === "book" && <BookStep first={contact.first} last={contact.last} email={contact.email} phone={contact.phone} />}
      {step === "staff" && <StaffStep />}
      {step === "patient" && <PatientStep onBack={() => go("role")} />}
    </div>
  );
}

function Question({ title, hint, children }: { title: string; hint?: string; children: ReactNode }) {
  return (
    <div className="gp-q">
      <h2 className="gp-q-title">{title}</h2>
      {hint && <p className="gp-q-hint">{hint}</p>}
      {children}
    </div>
  );
}

function Field({ label, id, children }: { label: string; id: string; children: ReactNode }) {
  return (
    <div className="gp-field">
      <label htmlFor={id}>{label}</label>
      {children}
    </div>
  );
}

function TextStep({
  title,
  hint,
  label,
  placeholder,
  value,
  autoComplete,
  onChange,
  onNext,
}: {
  title: string;
  hint: string;
  label: string;
  placeholder: string;
  value: string;
  autoComplete: string;
  onChange: (v: string) => void;
  onNext: () => void;
}) {
  return (
    <Question title={title} hint={hint}>
      <form
        className="gp-form"
        onSubmit={(e) => {
          e.preventDefault();
          if (value.trim()) onNext();
        }}
      >
        <Field label={label} id="gp-text">
          <input
            id="gp-text"
            required
            maxLength={150}
            placeholder={placeholder}
            autoComplete={autoComplete}
            autoCapitalize="none"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            data-autofocus
          />
        </Field>
        <button type="submit" className="gp-btn gp-next" disabled={!value.trim()}>
          Next <span aria-hidden="true">→</span>
        </button>
      </form>
    </Question>
  );
}

function BookStep({ first, last }: { first: string; last: string; email?: string; phone?: string }) {
  // Names only: email/phone in the calendar URL would leak into the pixel page URL.
  const qs = new URLSearchParams({ first_name: first.trim(), last_name: last.trim() });
  const src = `${SITE.bookingUrl}?${qs.toString()}`;
  return (
    <div className="gp-q gp-book">
      <p className="gp-mono gp-done">
        <span aria-hidden="true">✓</span> Answers received
      </p>
      <h2 className="gp-q-title" data-autofocus tabIndex={-1}>
        Last step: pick a time
      </h2>
      <p className="gp-q-hint">
        Your free 30-minute Growth Plan Call. We&apos;ll build your homepage preview before we meet.
      </p>
      <Script src="https://api.rgvperformancemarketing.com/js/form_embed.js" strategy="afterInteractive" />
      <iframe src={src} id={BOOKING_ID} title="Book your free Growth Plan Call" scrolling="no" className="gp-embed" />
      <p className="gp-fine">
        Calendar not loading?{" "}
        <a href={src} target="_blank" rel="noopener noreferrer" className="gp-link">
          Open the calendar in a new tab
        </a>
        .
      </p>
    </div>
  );
}

function StaffStep() {
  const [copied, setCopied] = useState(false);
  // Only ever rendered after the visitor answers, never on the server, so
  // reading navigator during the first render can't cause a hydration mismatch.
  const [canShare] = useState(() => typeof navigator !== "undefined" && typeof navigator.share === "function");
  const link = `${SITE.url}/growth-plan?utm_source=staff_share&utm_medium=referral`;
  const text = "Saw this for our practice: a free homepage preview and 90-day growth plan. Takes 2 minutes.";


  async function copy() {
    try {
      await navigator.clipboard.writeText(link);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = link;
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
      } catch {
        /* nothing else to try; the link is visible on screen */
      }
      ta.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }

  async function share() {
    try {
      await navigator.share({ title: "Free Growth Plan for our practice", text, url: link });
    } catch {
      /* closed the sheet: nothing to do */
    }
  }

  return (
    <div className="gp-q">
      <p className="gp-mono gp-done">
        <span aria-hidden="true">✓</span> Thanks, we got your answers
      </p>
      <h2 className="gp-q-title" data-autofocus tabIndex={-1}>
        Send this to your owner
      </h2>
      <p className="gp-q-hint">
        The Growth Plan Call is for the person who makes marketing decisions. Send them this link and they can book a
        time in about two minutes.
      </p>
      <div className="gp-share-link" aria-label="Link to share">
        {link.replace("https://", "")}
      </div>
      <div className="gp-share-actions">
        {canShare && (
          <button type="button" className="gp-btn" onClick={share}>
            Share link <span aria-hidden="true">→</span>
          </button>
        )}
        <button type="button" className={canShare ? "gp-btn gp-btn--ghost" : "gp-btn"} onClick={copy}>
          {copied ? "Link copied" : "Copy link"}
        </button>
      </div>
      <p className="gp-fine" role="status">
        {copied ? "Copied. Paste it in a text or email to your owner." : " "}
      </p>
    </div>
  );
}

function PatientStep({ onBack }: { onBack: () => void }) {
  return (
    <div className="gp-q">
      <h2 className="gp-q-title" data-autofocus tabIndex={-1}>
        This page is for practice owners
      </h2>
      <p className="gp-q-hint">
        Thanks for stopping by. We help med spas and aesthetic practices grow, so we can&apos;t book treatments here.
        For an appointment, please contact your med spa directly.
      </p>
      <div className="gp-share-actions">
        <Link href="/" className="gp-btn">
          Visit our homepage <span aria-hidden="true">→</span>
        </Link>
        <button type="button" className="gp-btn gp-btn--ghost" onClick={onBack}>
          I picked the wrong answer
        </button>
      </div>
    </div>
  );
}
