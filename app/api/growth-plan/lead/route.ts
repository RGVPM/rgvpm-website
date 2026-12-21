import { NextResponse, type NextRequest } from "next/server";
import { PLANS } from "@/lib/site";

/**
 * POST /api/growth-plan/lead
 *
 * Pre-call form from /growth-plan (the Meta ads landing page). Upserts the
 * person into GoHighLevel by email + phone, tags them, and writes every answer
 * as a contact note (no custom-field IDs exist yet, so a note is the safe
 * place for them) so Derrick has it before the call. The page also posts the
 * same answers to Netlify Forms ("growth-plan"), so nothing is lost if GHL is
 * down or not configured.
 *
 * Tags: growth-plan, qualified-yes | qualified-no, role-<role>,
 * gp-plan-<foundation|waitlist|department|unsure>,
 * gp-budget-<none|under-1k|1k-3k|3k-plus>,
 * gp-challenge-<new-patients|leads-dont-book|no-time|not-sure-whats-working|other>,
 * ref-<ref>, sms-ok.
 *
 * Needs GHL_API_TOKEN in Netlify: a Private Integration token from the RGVPM
 * sub-account with contacts.write. Without it this returns 503 and the lead
 * lands only in Netlify Forms. GHL_API_BASE exists only so local testing can
 * point at a mock server instead of the real API.
 */
const LOCATION_ID = process.env.GHL_LOCATION_ID ?? "yfZzKZcduiIr57ods1Nr"; // RGVPM sub-account
const GHL_BASE = process.env.GHL_API_BASE ?? "https://services.leadconnectorhq.com";

const ROLES = ["owner", "partner", "manager", "other"] as const;
type Role = (typeof ROLES)[number];
const QUALIFIED: Role[] = ["owner", "partner", "manager"];

/** Allowed answers -> label for the note. Anything else is dropped. */
const PLAN_LABELS: Record<string, string> = Object.fromEntries([
  ...PLANS.map((p) => [p.id, p.name] as const),
  ["unsure", "Not sure yet"] as const,
]);
const BUDGET_LABELS: Record<string, string> = {
  none: "Not running ads yet",
  "under-1k": "Under $1,000",
  "1k-3k": "$1,000-$3,000",
  "3k-plus": "$3,000+",
};
const CHALLENGE_LABELS: Record<string, string> = {
  "new-patients": "Not enough new patients",
  "leads-dont-book": "Leads don't book",
  "no-time": "No time for marketing",
  "not-sure-whats-working": "Not sure what's working",
  other: "Other",
};
const pick = (map: Record<string, string>, v: string | undefined) => (v && Object.hasOwn(map, v) ? v : "");

const FIELDS = [
  "role",
  "plan",
  "budget",
  "challenge",
  "practice",
  "website",
  "notes",
  "first_name",
  "last_name",
  "email",
  "phone",
  "sms_consent",
  "ref",
  "event_id",
  "landing_page",
  "referrer",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "hp_gp",
] as const;
type Body = Partial<Record<(typeof FIELDS)[number], string>>;

/** Trim and cap every field so nothing oversized reaches GHL. */
function clean(raw: unknown): Body {
  const src = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const out: Body = {};
  for (const k of FIELDS) {
    const v = src[k];
    if (typeof v === "string") {
      const max = k === "landing_page" || k === "referrer" ? 500 : k === "notes" ? 300 : 200;
      out[k] = v.trim().slice(0, max);
    }
  }
  return out;
}

/** Tag-safe slug: lowercase letters, digits and dashes only. */
const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);

export async function POST(req: NextRequest) {
  const b = clean(await req.json().catch(() => ({})));

  // Honeypot: pretend success so bots learn nothing.
  if (b.hp_gp) return NextResponse.json({ ok: true });

  const email = (b.email ?? "").toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false, error: "email" }, { status: 400 });
  }
  const role = (ROLES as readonly string[]).includes(b.role ?? "") ? (b.role as Role) : null;
  if (!role) return NextResponse.json({ ok: false, error: "role" }, { status: 400 });
  const qualified = QUALIFIED.includes(role);

  const token = process.env.GHL_API_TOKEN;
  if (!token) return NextResponse.json({ ok: false, error: "not-configured" }, { status: 503 });

  const headers = {
    Authorization: `Bearer ${token}`,
    Version: "2021-07-28",
    "Content-Type": "application/json",
    Accept: "application/json",
  };

  const ref = slug(b.ref ?? "");
  const origin = ref
    ? `ref ${ref}`
    : [b.utm_source, b.utm_campaign].filter(Boolean).join(" / ") || "direct";
  // US numbers to E.164 (+1XXXXXXXXXX); anything else is left off the upsert so GHL never rejects it.
  const digits = (b.phone ?? "").replace(/\D/g, "");
  const phone =
    digits.length === 10 ? `+1${digits}` : digits.length === 11 && digits.startsWith("1") ? `+${digits}` : "";

  const up = await fetch(`${GHL_BASE}/contacts/upsert`, {
    method: "POST",
    headers,
    body: JSON.stringify({
      locationId: LOCATION_ID,
      email,
      phone: phone.length >= 7 ? phone : undefined,
      firstName: b.first_name || undefined,
      lastName: b.last_name || undefined,
      companyName: b.practice || undefined,
      website: b.website || undefined,
      source: `Growth Plan page: ${origin}`.slice(0, 120),
    }),
  });
  const data = (await up.json().catch(() => ({}))) as { contact?: { id?: string } };
  const id = data.contact?.id;
  if (!up.ok || !id) {
    console.error("GHL growth-plan upsert failed:", up.status, JSON.stringify(data).slice(0, 300));
    return NextResponse.json({ ok: false, error: "ghl" }, { status: 502 });
  }

  const tags = ["growth-plan", qualified ? "qualified-yes" : "qualified-no", `role-${role}`];
  const planId = pick(PLAN_LABELS, b.plan);
  const budget = pick(BUDGET_LABELS, b.budget);
  const challenge = pick(CHALLENGE_LABELS, b.challenge);
  if (planId) tags.push(`gp-plan-${planId}`);
  if (budget) tags.push(`gp-budget-${budget}`);
  if (challenge) tags.push(`gp-challenge-${challenge}`);
  if (ref) tags.push(`ref-${ref}`);
  if (b.sms_consent === "yes") tags.push("sms-ok", "marketing-opt-in");

  const note = [
    "Pre-call form (/growth-plan)",
    `Name: ${[b.first_name, b.last_name].filter(Boolean).join(" ") || "-"}`,
    `Practice: ${b.practice || "-"}`,
    `Website / Instagram: ${b.website || "-"}`,
    `Role: ${role} (qualified: ${qualified ? "yes" : "no"})`,
    `Plan card they tapped: ${planId ? PLAN_LABELS[planId] : "none"}`,
    `Monthly ad budget: ${budget ? BUDGET_LABELS[budget] : "-"}`,
    `Biggest challenge: ${challenge ? CHALLENGE_LABELS[challenge] : "-"}`,
    `Anything we should know: ${b.notes || "-"}`,
    `Marketing opt-in (content by text/email/phone): ${b.sms_consent === "yes" ? "yes" : "no"}`,
    `Source: ${origin}`,
    b.utm_medium || b.utm_content || b.utm_term
      ? `UTM: medium=${b.utm_medium || "-"} content=${b.utm_content || "-"} term=${b.utm_term || "-"}`
      : "",
    b.event_id ? `Meta event ID: ${b.event_id}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  // Tags and the note are independent; send both and report either failure.
  const [tag, noteRes] = await Promise.all([
    fetch(`${GHL_BASE}/contacts/${id}/tags`, { method: "POST", headers, body: JSON.stringify({ tags }) }),
    fetch(`${GHL_BASE}/contacts/${id}/notes`, { method: "POST", headers, body: JSON.stringify({ body: note }) }),
  ]);
  if (!tag.ok || !noteRes.ok) {
    console.error("GHL growth-plan tag/note failed:", tag.status, noteRes.status);
    return NextResponse.json({ ok: false, error: "ghl-tag" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
