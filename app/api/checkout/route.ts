import { NextResponse, type NextRequest } from "next/server";
import { SITE, STRIPE_LINKS } from "@/lib/site";

/**
 * GET /api/checkout?plan=site
 *
 * Self-serve signup for Website only: a Stripe Checkout session (the monthly
 * subscription plus the one-time build fee) and a redirect there. Price IDs come
 * from env vars, so prices are changed in Stripe, not here.
 *
 * The three plans (plan=foundation|waitlist|department) have no checkout yet, so
 * they, and links from the retired add-on menu (any `add=`), go to the booking
 * page. Links to the retired bundle plans (machine|market) go to /pricing.
 *
 * Until the env vars are set, Website only falls back to its payment link, so
 * the button never dead-ends.
 */
const PRICE_ENV = {
  site: "STRIPE_PRICE_SITE",
  buildFee: "STRIPE_PRICE_BUILD_FEE",
} as const;

/** Plans sold on a free call. The Foundation has its own payment link. */
const BOOK_A_CALL = ["waitlist", "department"];

/** Payment link that works today, for Website only. */
const FALLBACK_LINK = "https://buy.stripe.com/7sY9ATeDa4ui3dwg7T7Zu0F";

export async function GET(req: NextRequest) {
  const params = req.nextUrl.searchParams;
  const planParam = params.get("plan");
  if (planParam === "machine" || planParam === "market") {
    return NextResponse.redirect(`${SITE.url}/pricing`, 303);
  }
  if (planParam === "foundation") {
    return NextResponse.redirect(STRIPE_LINKS.foundation, 303);
  }
  // The add-on menu is retired; old add-on links become a free call.
  if ((planParam && BOOK_A_CALL.includes(planParam)) || params.get("add")) {
    return NextResponse.redirect(SITE.bookingUrl, 303);
  }

  const key = process.env.STRIPE_SECRET_KEY;
  // Website only: the monthly site plus the one-time build fee.
  const items = (["site", "buildFee"] as const).map((k) => process.env[PRICE_ENV[k]]);

  if (!key || items.some((id) => !id)) {
    return NextResponse.redirect(FALLBACK_LINK, 303);
  }

  const body = new URLSearchParams({
    mode: "subscription",
    success_url: `${SITE.url}/welcome?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${SITE.url}/pricing`,
    allow_promotion_codes: "true",
    billing_address_collection: "auto",
    "phone_number_collection[enabled]": "true",
    "subscription_data[metadata][plan]": "site",
  });
  items.forEach((price, i) => {
    body.set(`line_items[${i}][price]`, price!);
    body.set(`line_items[${i}][quantity]`, "1");
  });

  const res = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });
  const session = (await res.json()) as { url?: string; error?: { message: string } };
  if (!res.ok || !session.url) {
    console.error("Stripe checkout failed:", session.error?.message ?? res.status);
    return NextResponse.redirect(SITE.bookingUrl, 303);
  }
  return NextResponse.redirect(session.url, 303);
}
