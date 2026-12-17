"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import Script from "next/script";
import { PLANS, SITE } from "@/lib/site";
import { track } from "@/lib/track";
import { PICK_PLAN_EVENT } from "./PlanPickButton";

/**
 * The /growth-plan pre-call form: one short screen, then a gate.
 *
 *   owner / partner / manager -> "Last step: pick a time" + the GHL calendar
 *   other                     -> friendly note + "send this to your owner" link
 *
 * Submissions go two ways at once, like the /daily-vitals waitlist:
 *   1. Netlify Forms, form "growth-plan" (registered in public/__forms.html;
 *      every field name here must be listed there or Netlify drops it).
 *   2. /api/growth-plan/lead, which upserts the contact in GHL with tags and
 *      writes every answer as a note, so Derrick has it before the call.
 * The visitor moves to the gate whatever happens to either request.
 *
 * Meta: ViewContent once on mount; Lead only for qualified roles, with an
 * eventID that also rides along to both destinations for later dedup.
 * Schedule fires from the GHL calendar itself, so it isn't fired here.
 *
 * Plan cards on the page pre-select a plan through PICK_PLAN_EVENT.
 */

const FORM_NAME = "growth-plan";
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;
const QUALIFIED = ["owner", "partner", "manager"];
const BOOKING_ID = "gp-booking-rgvpmdiscoverycall";
const NOTES_MAX = 300;

const ROLES = [
  { value: "owner", label: "Owner" },
  { value: "partner", label: "Partner" },
  { value: "manager", label: "Manager" },
  { value: "other", label: "Other" },
] as const;

const PLAN_OPTIONS = [...PLANS.map((p) => ({ value: p.id as string, label: p.name })), { value: "unsure", label: "Not sure yet" }];

const BUDGETS = [
  { value: "none", label: "Not running ads yet" },
  { value: "under-1k", label: "Under $1,000" },
  { value: "1k-3k", label: "$1,000–$3,000" },
  { value: "3k-plus", label: "$3,000+" },
] as const;

const CHALLENGES = [
  { value: "new-patients", label: "Not enough new patients" },
  { value: "leads-dont-book", label: "Leads don't book" },
  { value: "no-time", label: "No time for marketing" },
  { value: "not-sure-whats-working", label: "Not sure what's working" },
  { value: "other", label: "Other" },
] as const;

type Values = {
  first: string;
  last: string;
  email: string;
  phone: string;
  practice: string;
  website: string;
  role: string;
  plan: string;
  budget: string;
  challenge: string;
  notes: string;
};
type Key = keyof Values;
type Errors = Partial<Record<Key, string>>;

const EMPTY: Values = {
  first: "",
  last: "",
  email: "",
  phone: "",
  practice: "",
  website: "",
  role: "",
  plan: "",
  budget: "",
  challenge: "",
  notes: "",
};

/** Field order, so submit can focus the first problem. */
const ORDER: Key[] = ["first", "last", "email", "phone", "practice", "website", "role", "plan", "budget", "challenge", "notes"];

function check(k: Key, v: Values): string {
  const s = v[k].trim();
  switch (k) {
    case "first":
      return s ? "" : "Add your first name.";
    case "last":
      return s ? "" : "Add your last name.";
    case "email":
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s) ? "" : "Add an email like you@yourspa.com.";
    case "phone":
      return s.replace(/\D/g, "").length >= 10 ? "" : "Add a mobile number, like (210) 555-0123.";
    case "practice":
      return s ? "" : "Add your practice name.";
    case "role":
      return s ? "" : "Pick your role.";
    case "plan":
      return s ? "" : "Pick a plan, or \"Not sure yet\".";
    case "budget":
      return s ? "" : "Pick your monthly ad budget.";
    case "challenge":
      return s ? "" : "Pick your biggest challenge.";
    case "notes":
      return s.length <= NOTES_MAX ? "" : `Keep it under ${NOTES_MAX} characters.`;
    default:
      return "";
  }
}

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
  const [stage, setStage] = useState<"form" | "book" | "other">("form");
  const [v, setV] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<Key, boolean>>>({});
  const [sending, setSending] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const viewed = useRef(false);

  useEffect(() => {
    if (viewed.current) return;
    viewed.current = true;
    track("ViewContent", { content_name: "Growth Plan" });
  }, []);

  // A plan card's "This one sounds right" pre-selects that plan.
  useEffect(() => {
    const onPick = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      if (!PLAN_OPTIONS.some((p) => p.value === id)) return;
      setV((p) => ({ ...p, plan: id }));
      setErrors((x) => ({ ...x, plan: "" }));
    };
    window.addEventListener(PICK_PLAN_EVENT, onPick);
    return () => window.removeEventListener(PICK_PLAN_EVENT, onPick);
  }, []);

  // After submit: keep the next step in view and move focus to its heading.
  useEffect(() => {
    if (stage === "form") return;
    const el = cardRef.current;
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    el.querySelector<HTMLElement>("[data-autofocus]")?.focus({ preventScroll: true });
  }, [stage]);

  function set(k: Key, value: string) {
    const next = { ...v, [k]: value };
    setV(next);
    // Once a field has been left (or submit tried), re-check it as they type.
    if (touched[k]) setErrors((x) => ({ ...x, [k]: check(k, next) }));
  }

  function blur(k: Key) {
    setTouched((t) => ({ ...t, [k]: true }));
    setErrors((x) => ({ ...x, [k]: check(k, v) }));
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;

    const all: Errors = {};
    for (const k of ORDER) {
      const msg = check(k, v);
      if (msg) all[k] = msg;
    }
    setErrors(all);
    setTouched(Object.fromEntries(ORDER.map((k) => [k, true])));
    const first = ORDER.find((k) => all[k]);
    if (first) {
      const el = document.getElementById(first === "role" ? "gp-role-owner" : `gp-${first}`);
      el?.focus();
      return;
    }

    setSending(true);
    const fd = new FormData(e.currentTarget);
    const qualified = QUALIFIED.includes(v.role);
    const eventId = newEventId();

    const fields: Record<string, string> = {
      role: v.role,
      plan: v.plan,
      budget: v.budget,
      challenge: v.challenge,
      practice: v.practice.trim(),
      website: v.website.trim(),
      notes: v.notes.trim().slice(0, NOTES_MAX),
      first_name: v.first.trim(),
      last_name: v.last.trim(),
      email: v.email.trim(),
      phone: v.phone.trim(),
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
    setStage(qualified ? "book" : "other");
  }

  const err = (k: Key) => (errors[k] ? { "aria-invalid": true, "aria-describedby": `gp-${k}-err` } : {});

  return (
    <div className="gp-card" ref={cardRef}>
      {stage === "form" && (
        <form name={FORM_NAME} onSubmit={submit} className="gp-form" noValidate>
          {/* Honeypot: off-screen, not display:none, so bots still fill it. */}
          <p className="gp-hp" aria-hidden="true">
            <label>
              Leave this empty <input name="hp_gp" tabIndex={-1} autoComplete="off" />
            </label>
          </p>

          <div className="gp-grid">
            <Field label="First name" k="first" error={errors.first}>
              <input
                id="gp-first"
                maxLength={60}
                autoComplete="given-name"
                value={v.first}
                onChange={(e) => set("first", e.target.value)}
                onBlur={() => blur("first")}
                {...err("first")}
              />
            </Field>
            <Field label="Last name" k="last" error={errors.last}>
              <input
                id="gp-last"
                maxLength={60}
                autoComplete="family-name"
                value={v.last}
                onChange={(e) => set("last", e.target.value)}
                onBlur={() => blur("last")}
                {...err("last")}
              />
            </Field>
            <Field label="Email" k="email" error={errors.email}>
              <input
                id="gp-email"
                type="email"
                maxLength={254}
                autoComplete="email"
                inputMode="email"
                autoCapitalize="none"
                spellCheck={false}
                value={v.email}
                onChange={(e) => set("email", e.target.value)}
                onBlur={() => blur("email")}
                {...err("email")}
              />
            </Field>
            <Field label="Mobile phone" k="phone" error={errors.phone}>
              <input
                id="gp-phone"
                type="tel"
                maxLength={30}
                autoComplete="tel"
                inputMode="tel"
                value={v.phone}
                onChange={(e) => set("phone", e.target.value)}
                onBlur={() => blur("phone")}
                {...err("phone")}
              />
            </Field>
            <Field label="Practice name" k="practice" error={errors.practice}>
              <input
                id="gp-practice"
                maxLength={120}
                autoComplete="organization"
                value={v.practice}
                onChange={(e) => set("practice", e.target.value)}
                onBlur={() => blur("practice")}
                {...err("practice")}
              />
            </Field>
            <Field label="Website or Instagram" optional k="website">
              <input
                id="gp-website"
                maxLength={150}
                placeholder="yourspa.com or @yourspa"
                autoCapitalize="none"
                spellCheck={false}
                value={v.website}
                onChange={(e) => set("website", e.target.value)}
              />
            </Field>

            <fieldset className="gp-span gp-fieldset" {...(errors.role ? { "aria-describedby": "gp-role-err" } : {})}>
              <legend>Your role</legend>
              <div className="gp-seg">
                {ROLES.map((r) => (
                  <label key={r.value} className={`gp-seg-opt${v.role === r.value ? " is-on" : ""}`}>
                    <input
                      type="radio"
                      name="role"
                      id={`gp-role-${r.value}`}
                      value={r.value}
                      checked={v.role === r.value}
                      onChange={() => {
                        setV((p) => ({ ...p, role: r.value }));
                        setErrors((x) => ({ ...x, role: "" }));
                      }}
                    />
                    <span>{r.label}</span>
                  </label>
                ))}
              </div>
              {errors.role && (
                <p className="gp-err" id="gp-role-err">
                  {errors.role}
                </p>
              )}
            </fieldset>

            <Field label="Which plan sounds right?" k="plan" error={errors.plan} span>
              <Select id="gp-plan" value={v.plan} options={PLAN_OPTIONS} onChange={(x) => set("plan", x)} onBlur={() => blur("plan")} a11y={err("plan")} />
            </Field>
            <Field label="Monthly ad budget" k="budget" error={errors.budget}>
              <Select id="gp-budget" value={v.budget} options={BUDGETS} onChange={(x) => set("budget", x)} onBlur={() => blur("budget")} a11y={err("budget")} />
            </Field>
            <Field label="Biggest challenge" k="challenge" error={errors.challenge}>
              <Select
                id="gp-challenge"
                value={v.challenge}
                options={CHALLENGES}
                onChange={(x) => set("challenge", x)}
                onBlur={() => blur("challenge")}
                a11y={err("challenge")}
              />
            </Field>
            <Field label="Anything we should know?" optional k="notes" error={errors.notes} span>
              <textarea
                id="gp-notes"
                rows={3}
                maxLength={NOTES_MAX}
                value={v.notes}
                onChange={(e) => set("notes", e.target.value)}
                aria-invalid={errors.notes ? true : undefined}
                aria-describedby={errors.notes ? "gp-notes-count gp-notes-err" : "gp-notes-count"}
              />
              <span className="gp-count" id="gp-notes-count">
                {v.notes.length}/{NOTES_MAX}
              </span>
            </Field>
          </div>

          <label className="gp-check">
            <input type="checkbox" name="sms_consent" value="yes" />
            <span>
              OK to text me about my call <span className="gp-opt">(optional)</span>
            </span>
          </label>
          <button type="submit" className="gp-btn" disabled={sending}>
            {sending ? (
              "Sending…"
            ) : (
              <>
                Pick my call time <span aria-hidden="true">→</span>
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
      )}

      {stage === "book" && <BookStep first={v.first} last={v.last} />}
      {stage === "other" && <OtherStep />}
    </div>
  );
}

function Field({
  label,
  k,
  error,
  optional,
  span,
  children,
}: {
  label: string;
  k: Key;
  error?: string;
  optional?: boolean;
  span?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={`gp-field${span ? " gp-span" : ""}`}>
      <label htmlFor={`gp-${k}`}>
        {label} {optional && <span className="gp-opt">(optional)</span>}
      </label>
      {children}
      {error && (
        <p className="gp-err" id={`gp-${k}-err`}>
          {error}
        </p>
      )}
    </div>
  );
}

function Select({
  id,
  value,
  options,
  onChange,
  onBlur,
  a11y,
}: {
  id: string;
  value: string;
  options: readonly { value: string; label: string }[];
  onChange: (v: string) => void;
  onBlur: () => void;
  a11y: Record<string, unknown>;
}) {
  return (
    <select id={id} value={value} onChange={(e) => onChange(e.target.value)} onBlur={onBlur} className={value ? "" : "is-empty"} {...a11y}>
      <option value="" disabled>
        Choose one
      </option>
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}

function BookStep({ first, last }: { first: string; last: string }) {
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
      <p className="gp-q-hint">Your free 30-minute call with Derrick or Kelsey. We&apos;ll come with ideas for your practice.</p>
      <Script src="https://api.rgvperformancemarketing.com/js/form_embed.js" strategy="afterInteractive" />
      <iframe src={src} id={BOOKING_ID} title="Book your free 30-minute call" scrolling="no" className="gp-embed" />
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

function OtherStep() {
  const [copied, setCopied] = useState(false);
  // Only ever rendered after the visitor answers, never on the server, so
  // reading navigator during the first render can't cause a hydration mismatch.
  const [canShare] = useState(() => typeof navigator !== "undefined" && typeof navigator.share === "function");
  const link = `${SITE.url}/growth-plan?utm_source=staff_share&utm_medium=referral`;
  const text = "Saw this for our practice: a done-for-you marketing system, and a free 30-minute call to see if it fits.";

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
      await navigator.share({ title: "A marketing system for our practice", text, url: link });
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
        This call is for the person who makes marketing decisions. Send them this link and they can pick a time in about a
        minute. (Looking to book a treatment? Please contact your med spa directly.)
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
        {copied ? "Copied. Paste it in a text or email to your owner." : " "}
      </p>
    </div>
  );
}
