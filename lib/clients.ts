export interface Client {
  /** Client business name (used as the logo's alt text and text fallback). */
  name: string;
  /** Client website — rendered as a real dofollow backlink (passes SEO value to them).
   *  Omit it and the logo renders as a plain, unlinked image. */
  url?: string;
  /** Path to the logo file in /public/clients/, e.g. "/clients/dvash-aesthetics.png".
   *  If omitted, the client name renders as a text wordmark instead. */
  logo?: string;
  /** Optional per-logo max height in px (default 84) — for visually balancing
   *  logos that read larger/smaller than the rest. */
  maxHeight?: number;
}

/**
 * Client logos for the homepage "Trusted by" marquee.
 * Each entry becomes a dofollow link to the client's site (a backlink for them).
 *
 * TODO(owner): add your real clients. For each:
 *   1. Drop their logo (transparent PNG/SVG, ~light on dark works best) in public/clients/
 *   2. Add an entry below with their name, website URL, and the logo path.
 * The marquee section stays hidden until at least one client is listed.
 *
 * Example:
 *   { name: "D'Vash Aesthetics", url: "https://www.dvashaesthetics.com", logo: "/clients/dvash-aesthetics.png" },
 */
export const CLIENTS: Client[] = [
  { name: "Us To You Mobile Health", url: "https://www.ustoyoumobilehealth.com", logo: "/clients/us-to-you-mobile-health.webp" },
  { name: "D'Vash Aesthetics", url: "https://www.dvashaesthetics.com", logo: "/clients/dvash-aesthetics.png" },
  { name: "NeuroMotion Rehabilitation", url: "https://neuromotionrehabilitation.com", logo: "/clients/neuromotion-rehab.png", maxHeight: 92 },
  // Unlinked by request.
  { name: "6 Day Medical Weight Loss", logo: "/clients/6-day-medical-weight-loss.png", maxHeight: 56 },
  { name: "V&S Painting & More", url: "https://vspaintingaustin.com", logo: "/clients/vs-painting.png", maxHeight: 60 },
  // Recolored navy from the champagne original so it reads on the cream strip.
  { name: "The Spa Business Coach", logo: "/clients/the-spa-business-coach.png", maxHeight: 70 },
  // No website yet (Instagram only), so it renders unlinked.
  { name: "Tsukie Coffee", logo: "/clients/tsukie-coffee.png", maxHeight: 96 },
  { name: "Glammed Up Aesthetics", logo: "/clients/glammed-up-aesthetics.png", maxHeight: 76 },
  // Unlinked by request.
  { name: "DrBrainRx", logo: "/clients/drbrainrx.svg" },
  { name: "Naples Beauty Co.", logo: "/clients/naples-beauty-co.png", maxHeight: 84 },
  { name: "Skin Perfections Medical Spa", logo: "/clients/skin-perfections.png", maxHeight: 84 },
  // DNA-helix logo from faceforwardstl.com: black background knocked out and
  // the white parts recolored navy so it reads on the cream strip. Taller than
  // default so the small "Regenerative Aesthetics" line stays legible.
  // Unlinked by request.
  { name: "Face Forward Regenerative Aesthetics", logo: "/clients/face-forward.png", maxHeight: 120 },
  // Teal + gray transparent PNG from beautiphiyou.com, used as-is.
  // Unlinked by request.
  { name: "Beautiphi Aesthetic Boutique", logo: "/clients/beautiphi.png" },
];
