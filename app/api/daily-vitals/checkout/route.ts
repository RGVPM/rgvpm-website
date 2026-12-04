import { NextResponse, type NextRequest } from "next/server";
import { SITE } from "@/lib/site";

/**
 * POST /api/daily-vitals/checkout  { "plan": "standard" | "member" }
 *
 * On-page checkout for Daily Vitals (public/daily-vitals.html). Creates an
 * embedded Stripe Checkout session and returns its client secret plus the
 * publishable key, so the card form opens inside the page instead of on a
 * Stripe page.
 *
 * Until STRIPE_SECRET_KEY and STRIPE_PUBLISHABLE_KEY are set in Netlify it
 * returns the plan's payment link, and the page sends the buyer there, so
 * the buy button never dead-ends.
 */
type Plan = "standard" | "member";

const PLANS: Record<Plan, { price: string; link: string }> = {
  standard: {
    price: process.env.STRIPE_PRICE_DV_STANDARD ?? "price_1Uj0gPH1SsuiB1OwqNgaCEtK", // $99/mo
    link: "https://buy.stripe.com/fZu3cv3Yw9OC7tMaNz7Zu0Q",
  },
  member: {
    price: process.env.STRIPE_PRICE_DV_MEMBER ?? "price_1Uj0gQH1SsuiB1OwoD35AiDz", // $49/mo, Beautiphi members
    link: "https://buy.stripe.com/6oUeVdamU2ma29sdZL7Zu0R",
  },
};

export async function POST(req: NextRequest) {
  const { plan: planParam } = (await req.json().catch(() => ({}))) as { plan?: string };
  const plan: Plan = planParam === "member" ? "member" : "standard";
  const { price, link } = PLANS[plan];

  const key = process.env.STRIPE_SECRET_KEY;
  const publishableKey = process.env.STRIPE_PUBLISHABLE_KEY;
  if (!key || !publishableKey) return NextResponse.json({ url: link });

  const body = new URLSearchParams({
    mode: "subscription",
    // Stripe renamed "embedded" to "embedded_page"; the old value is rejected.
    ui_mode: "embedded_page",
    redirect_on_completion: "if_required",
    return_url: `${SITE.url}/daily-vitals?paid={CHECKOUT_SESSION_ID}`,
    "line_items[0][price]": price,
    "line_items[0][quantity]": "1",
    allow_promotion_codes: "true",
    "phone_number_collection[enabled]": "true",
    "custom_fields[0][key]": "medspa",
    "custom_fields[0][label][type]": "custom",
    "custom_fields[0][label][custom]": "Med spa name",
    "custom_fields[0][type]": "text",
    "custom_fields[1][key]": "crm",
    "custom_fields[1][label][type]": "custom",
    "custom_fields[1][label][custom]": "Which CRM do you use?",
    "custom_fields[1][type]": "text",
    "custom_fields[1][optional]": "true",
    "subscription_data[metadata][product]": "daily-vitals",
    "subscription_data[metadata][plan]": plan,
  });

  const res = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });
  const session = (await res.json()) as { client_secret?: string; error?: { message: string } };
  if (!res.ok || !session.client_secret) {
    console.error("Daily Vitals checkout failed:", session.error?.message ?? res.status);
    return NextResponse.json({ url: link });
  }
  return NextResponse.json({ clientSecret: session.client_secret, publishableKey });
}
