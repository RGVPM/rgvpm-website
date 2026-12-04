import { NextResponse } from "next/server";
import { SITE } from "@/lib/site";

/**
 * POST /api/daily-vitals/checkout
 *
 * On-page checkout for Daily Vitals (public/daily-vitals.html). Creates an
 * embedded Stripe Checkout session and returns its client secret plus the
 * publishable key, so the card form opens inside the page instead of on a
 * Stripe page.
 *
 * Until STRIPE_SECRET_KEY and STRIPE_PUBLISHABLE_KEY are set in Netlify it
 * returns the payment link, and the page sends the buyer there, so the buy
 * button never dead-ends.
 *
 * One plan. Beautiphi members get $49/mo with the BEAUTIPHI promotion code.
 */
const PRICE = process.env.STRIPE_PRICE_DV_STANDARD ?? "price_1Uj0gPH1SsuiB1OwqNgaCEtK"; // $99/mo
const LINK = "https://buy.stripe.com/fZu3cv3Yw9OC7tMaNz7Zu0Q";

export async function POST() {
  const key = process.env.STRIPE_SECRET_KEY;
  const publishableKey = process.env.STRIPE_PUBLISHABLE_KEY;
  if (!key || !publishableKey) return NextResponse.json({ url: LINK });

  const body = new URLSearchParams({
    mode: "subscription",
    // Stripe renamed "embedded" to "embedded_page"; the old value is rejected.
    ui_mode: "embedded_page",
    redirect_on_completion: "if_required",
    return_url: `${SITE.url}/daily-vitals?paid={CHECKOUT_SESSION_ID}`,
    "line_items[0][price]": PRICE,
    "line_items[0][quantity]": "1",
    allow_promotion_codes: "true",
    "phone_number_collection[enabled]": "true",
    // Required first and last name, saved on the Stripe customer.
    "name_collection[individual][enabled]": "true",
    "name_collection[individual][optional]": "false",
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
  });

  const res = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });
  const session = (await res.json()) as { client_secret?: string; error?: { message: string } };
  if (!res.ok || !session.client_secret) {
    console.error("Daily Vitals checkout failed:", session.error?.message ?? res.status);
    return NextResponse.json({ url: LINK });
  }
  return NextResponse.json({ clientSecret: session.client_secret, publishableKey });
}
