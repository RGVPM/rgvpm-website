"use client";
import { useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { track } from "@/lib/track";
import { useLocalString, FREE_TEMPLATES_UNLOCK_KEY } from "@/lib/localStore";

/**
 * Email gate shared by the four free templates under /free-tools.
 *
 * `free` renders normally. `locked` is always in the HTML (so Google and AI
 * tools can read the whole template) but, until the visitor unlocks, it is
 * clipped to a short preview with a fade, made `inert` (no tabbing into
 * hidden Copy buttons), and followed by the unlock card.
 *
 * Unlock form, load-bearing parts (same contract as the ScanRank gate):
 *   1. The hidden form-name must equal FORM_NAME exactly, and
 *      public/__forms.html must register the same name and every field
 *      name, or Netlify drops the submission with no error.
 *   2. "company" is the honeypot. It sits off-screen, never display:none.
 *   3. Field names are the data contract for Netlify Forms. Don't rename.
 * Attribution (landing_page, referrer, utm_*) is added at submit time, so
 * the server HTML and the first client render match.
 *
 * On success one localStorage flag unlocks every template on this device.
 * Nothing is emailed to the visitor automatically, so the copy never says so.
 */

const FORM_NAME = "free-template-lead";
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;

const field: React.CSSProperties = {
  width: "100%",
  padding: "14px 16px",
  fontSize: 16, // 16px stops iOS zooming into the field on focus
  border: "1px solid var(--border)",
  borderRadius: 10,
  background: "#fff",
  color: "var(--navy)",
  fontFamily: "var(--font-dm-sans), sans-serif",
};
const label: React.CSSProperties = { display: "block", fontSize: 14, fontWeight: 600, color: "var(--navy)", marginBottom: 6 };

function attribution(): Record<string, string> {
  const params = new URLSearchParams(window.location.search);
  const out: Record<string, string> = {
    landing_page: (window.location.pathname + window.location.search).slice(0, 500),
    referrer: document.referrer.slice(0, 500),
  };
  for (const k of UTM_KEYS) out[k] = (params.get(k) ?? "").slice(0, 150);
  return out;
}

export function useTemplatesUnlocked(): [boolean, () => void] {
  const [flag, setFlag] = useLocalString(FREE_TEMPLATES_UNLOCK_KEY);
  return [flag === "1", () => setFlag("1")];
}

export default function FreeTemplateGate({
  slug,
  title,
  free,
  locked,
  lockedCount,
}: {
  slug: string;
  title: string;
  free: ReactNode;
  locked: ReactNode;
  /** e.g. "15 more FAQs": shown on the unlock card. */
  lockedCount: string;
}) {
  const [unlocked, unlock] = useTemplatesUnlocked();
  const [justUnlocked, setJustUnlocked] = useState(false);

  return (
    <>
      {free}
      {justUnlocked && (
        <div className="avc-unlock avc-unlock--done ft-unlock-done" role="status">
          <p className="avc-unlock-title rg-display">Unlocked</p>
          <p className="avc-unlock-text">
            The full template is open below. Every free template on this site is now open on this device.
          </p>
        </div>
      )}
      <div className={unlocked ? "ft-gated ft-gated--open" : "ft-gated"} inert={!unlocked}>
        {locked}
      </div>
      {!unlocked && (
        <UnlockCard
          slug={slug}
          title={title}
          lockedCount={lockedCount}
          onUnlock={() => {
            unlock();
            setJustUnlocked(true);
          }}
        />
      )}
    </>
  );
}

type Status = "idle" | "sending" | "error";

function UnlockCard({
  slug,
  title,
  lockedCount,
  onUnlock,
}: {
  slug: string;
  title: string;
  lockedCount: string;
  onUnlock: () => void;
}) {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    setStatus("sending");

    const body = new URLSearchParams();
    new FormData(form).forEach((v, k) => body.append(k, String(v)));
    for (const [k, v] of Object.entries(attribution())) body.set(k, v);
    try {
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      if (!res.ok) throw new Error(String(res.status));
    } catch {
      setStatus("error");
      return;
    }

    track("Lead", { content_name: title });
    onUnlock();
  }

  return (
    <div id="ft-unlock" className="avc-unlock ft-unlock">
      <h2 className="avc-unlock-title rg-display">Unlock the full template</h2>
      <p className="avc-unlock-text">
        {`Get ${lockedCount} free. Fill this in once and every free template on this site opens on this device.`}
      </p>
      <form name={FORM_NAME} onSubmit={onSubmit} className="avc-lead-form">
        <input type="hidden" name="form-name" value={FORM_NAME} />
        <input type="hidden" name="template" value={slug} />
        {/* Honeypot: off-screen, not display:none, so bots still fill it. */}
        <p className="avc-hp" aria-hidden="true">
          <label>
            Leave this empty <input name="company" tabIndex={-1} autoComplete="off" />
          </label>
        </p>
        <div className="avc-field">
          <label htmlFor="ft-first" style={label}>First name</label>
          <input id="ft-first" name="first_name" required maxLength={60} autoComplete="given-name" style={field} />
        </div>
        <div className="avc-field">
          <label htmlFor="ft-email" style={label}>Email</label>
          <input id="ft-email" name="email" type="email" required maxLength={254} autoComplete="email" inputMode="email" autoCapitalize="none" spellCheck={false} style={field} />
        </div>
        <div className="avc-field">
          <label htmlFor="ft-spa" style={label}>Spa name</label>
          <input id="ft-spa" name="business_name" required maxLength={100} autoComplete="organization" style={field} />
        </div>
        <div className="avc-field">
          <label htmlFor="ft-phone" style={label}>Phone <span className="avc-opt">(optional)</span></label>
          <input id="ft-phone" name="phone" type="tel" maxLength={30} autoComplete="tel" inputMode="tel" pattern="[0-9\(\)\+\-\.\s]{7,}" title="A phone number, like (956) 555-0123" style={field} />
        </div>
        <button type="submit" className="rg-btn avc-submit" disabled={status === "sending"}>
          {status === "sending" ? "Unlocking…" : <>Unlock the template <span aria-hidden="true">→</span></>}
        </button>
        {status === "error" && (
          <p role="alert" className="avc-error avc-lead-error">
            Something went wrong. Please try again, or email us at{" "}
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
          </p>
        )}
        <p className="avc-fine">
          Free. We&apos;ll email you now and then. Unsubscribe any time. See our{" "}
          <Link href="/privacy" className="rg-text-link">privacy policy</Link>.
        </p>
      </form>
    </div>
  );
}
