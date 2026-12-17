import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow the phone / other LAN devices to load dev JS chunks (HMR + hydration)
  // when testing via the local network IP. Without this, Next.js 16 blocks the
  // cross-origin dev resources and the client never hydrates, leaving the page
  // visible but non-interactive on those devices.
  allowedDevOrigins: ["192.168.1.233"],
  async rewrites() {
    return [
      // Daily Vitals (Dec 2026): CEO Summary product page with on-page Stripe
      // checkout via /api/daily-vitals/checkout. Built in rgv-marketing
      // clients/rgvpm/ceo-summary-agent (build.py).
      { source: "/daily-vitals", destination: "/daily-vitals.html" },
    ];
  },
  async redirects() {
    return [
      // /results was retired (Sept 2026). Google had it indexed, and the
      // hero + client marquee used to link there, so send stragglers home.
      { source: "/results", destination: "/", permanent: true },
      // The free templates hub was built at /free-tools, then merged into /tools.
      { source: "/free-tools", destination: "/tools", permanent: true },
      { source: "/free-tools/:slug", destination: "/tools/:slug", permanent: true },
      // City SEO blog posts retired Sept 2026: near-duplicates of each other
      // that competed with the city service pages for the same keywords.
      { source: "/blog/brownsville-seo-how-to-rank-local-business", destination: "/local-seo-brownsville-tx", permanent: true },
      { source: "/blog/harlingen-seo-how-to-rank-local-business", destination: "/local-seo-harlingen-tx", permanent: true },
      { source: "/blog/mcallen-seo-how-to-rank-local-business", destination: "/local-seo-mcallen-tx", permanent: true },
      // Lead-magnet setup page removed Sept 2026 (kit is now sent by email).
      // Google still had it queued and was reporting it as a 404.
      { source: "/claude-code-templates/kit", destination: "/claude-code-templates", permanent: true },
      // SMS & Email Marketing merged into Lead Management (Oct 2026): the
      // two pages described the same product. The permanent redirect passes
      // the old page's ranking to the merged one.
      { source: "/services/sms-email-marketing", destination: "/services/lead-management", permanent: true },
      // HVAC industry page retired Nov 2026: the agency repositioned to
      // medical aesthetics. Send the old URL to the medspa page with a 301.
      // The trailing-slash form is normalized by Next first, then lands here.
      { source: "/hvac-marketing-rgv", destination: "/medspa-marketing", statusCode: 301 },
      // The free AI tool was renamed ScanRank (Nov 2026) and moved from
      // /ai-visibility-check. Keep the old URL (and its scan endpoint) working.
      { source: "/ai-visibility-check", destination: "/scanrank", permanent: true },
      { source: "/ai-visibility-check/:path*", destination: "/scanrank/:path*", permanent: true },
      // Review request texts template removed Dec 2026. Send the old URL to the tools hub.
      { source: "/tools/review-request-texts", destination: "/tools", permanent: true },
      // Old offer pages retired Dec 2026 when pricing moved to three plans
      // (/pricing). /website-offer/thank-you stays up for old Stripe links.
      { source: "/practices", destination: "/pricing", permanent: true },
      { source: "/practices.html", destination: "/pricing", permanent: true },
      { source: "/website-offer", destination: "/pricing", permanent: true },
      { source: "/vbs", destination: "/pricing", permanent: true },
      { source: "/vbs.html", destination: "/pricing", permanent: true },
      { source: "/vbs-offer", destination: "/pricing", permanent: true },
      { source: "/vbs-offer.html", destination: "/pricing", permanent: true },
    ];
  },
};

export default nextConfig;
