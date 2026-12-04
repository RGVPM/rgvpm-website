import { NextResponse, type NextRequest } from "next/server";

/**
 * POST /api/daily-vitals/waitlist  { "name": "...", "email": "..." }
 *
 * "More agents" waitlist on /daily-vitals. Adds the person to GoHighLevel as
 * a contact tagged "more-agents"; a GHL workflow on that tag sends the
 * welcome email. The page also posts the same signup to Netlify Forms
 * ("more-agents"), so nothing is lost if GHL is down or not configured.
 *
 * Needs GHL_API_TOKEN in Netlify: a Private Integration token from the RGVPM
 * sub-account (Settings > Private Integrations) with contacts.write.
 */
const LOCATION_ID = process.env.GHL_LOCATION_ID ?? "yfZzKZcduiIr57ods1Nr"; // RGVPM sub-account

export async function POST(req: NextRequest) {
  const { name = "", email = "" } = (await req.json().catch(() => ({}))) as { name?: string; email?: string };
  const cleanEmail = email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return NextResponse.json({ ok: false, error: "email" }, { status: 400 });
  }

  const token = process.env.GHL_API_TOKEN;
  if (!token) return NextResponse.json({ ok: false, error: "not-configured" }, { status: 503 });

  const headers = {
    Authorization: `Bearer ${token}`,
    Version: "2021-07-28",
    "Content-Type": "application/json",
    Accept: "application/json",
  };
  const [firstName, ...rest] = name.trim().split(/\s+/);

  // Upsert by email so a returning contact isn't duplicated, then add the tags
  // separately: the tags endpoint adds to a contact's tags instead of replacing them.
  const up = await fetch("https://services.leadconnectorhq.com/contacts/upsert", {
    method: "POST",
    headers,
    body: JSON.stringify({
      locationId: LOCATION_ID,
      email: cleanEmail,
      firstName: firstName || undefined,
      lastName: rest.join(" ") || undefined,
      source: "Daily Vitals page: More agents waitlist",
    }),
  });
  const data = (await up.json().catch(() => ({}))) as { contact?: { id?: string } };
  const id = data.contact?.id;
  if (!up.ok || !id) {
    console.error("GHL waitlist upsert failed:", up.status, JSON.stringify(data).slice(0, 300));
    return NextResponse.json({ ok: false, error: "ghl" }, { status: 502 });
  }

  const tag = await fetch(`https://services.leadconnectorhq.com/contacts/${id}/tags`, {
    method: "POST",
    headers,
    body: JSON.stringify({ tags: ["more-agents", "daily-vitals-page"] }),
  });
  if (!tag.ok) {
    console.error("GHL waitlist tag failed:", tag.status, (await tag.text()).slice(0, 300));
    return NextResponse.json({ ok: false, error: "ghl-tag" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
