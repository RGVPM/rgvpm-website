import { Instrument_Sans } from "next/font/google";

// Homepage heading face: a tight, heavy grotesk in place of Bebas, so the
// page reads like a product company rather than a local shop. Self-hosted by
// next/font and exposed as --font-display on the homepage <main> only, so
// every other page keeps its Bebas headings.
export const display = Instrument_Sans({
  weight: "600",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
});
