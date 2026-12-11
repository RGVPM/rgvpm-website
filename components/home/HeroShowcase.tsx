import { Fragment } from "react";
import Image from "next/image";
import { SKIN_PERFECTIONS, DVASH, GLAMMED_UP, NAPLES } from "@/lib/work";

/**
 * Hero visual: a browser window and a phone in front of it, cycling through
 * four live client sites in sync (desktop capture in the browser, mobile
 * capture on the phone, real domain in the address bar). Captures are the
 * matched `hero` pairs in lib/work.ts.
 *
 * Server component. The cycle is pure CSS (`.rg-show-slide` in globals.css):
 * every slide runs the same 20s keyframes, offset 5s apart, so the browser,
 * the phone and the address bar always show the same site. With reduced
 * motion only the first site shows. The caption links to each live site.
 */
const SITES = [SKIN_PERFECTIONS, DVASH, GLAMMED_UP, NAPLES];

const domain = (url?: string) => (url ? url.replace(/^https?:\/\//, "").replace(/\/$/, "") : "");

export default function HeroShowcase() {
  return (
    <figure className="rg-show">
      <div className="rg-show-stage">
        <div className="rg-browser">
          <div className="rg-browser-bar" aria-hidden="true">
            <span className="rg-browser-dots">
              <i />
              <i />
              <i />
            </span>
            <span className="rg-browser-url">
              {SITES.map((site, i) => (
                <span key={site.name} className="rg-show-slide" style={{ ["--i" as string]: i }}>
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <rect x="5" y="11" width="14" height="10" rx="2" fill="currentColor" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" stroke="currentColor" strokeWidth="2.2" />
                  </svg>
                  {domain(site.url)}
                </span>
              ))}
            </span>
          </div>
          <div className="rg-browser-screen">
            {SITES.map((site, i) => (
              <Image
                key={site.name}
                src={site.hero!.desktop}
                alt={`${site.name} website on desktop, designed by us`}
                width={1600}
                height={1000}
                priority={i === 0}
                sizes="(max-width: 1023px) 92vw, 960px"
                className="rg-show-slide"
                style={{ ["--i" as string]: i }}
              />
            ))}
          </div>
        </div>

        <div className="rg-show-phone" aria-hidden="true">
          <div className="rg-show-phone-screen">
            {SITES.map((site, i) => (
              <Image
                key={site.name}
                src={site.hero!.mobile}
                alt=""
                width={585}
                height={1266}
                priority={i === 0}
                sizes="(max-width: 1023px) 30vw, 220px"
                className="rg-show-slide"
                style={{ ["--i" as string]: i }}
              />
            ))}
          </div>
        </div>
      </div>

      <figcaption className="rg-show-caption">
        Recent work:{" "}
        {SITES.map((s, i) => (
          <Fragment key={s.name}>
            {i > 0 && <span aria-hidden="true"> · </span>}
            <a href={s.url} target="_blank" rel="noopener">
              {s.short}
            </a>
          </Fragment>
        ))}
      </figcaption>
    </figure>
  );
}
