import Image from "next/image";
import { CLIENTS, type Client } from "@/lib/clients";

/**
 * Client logo wall: two rows of white logo tiles drifting in opposite
 * directions, faded at the edges. Logos keep their own colors. Renders
 * nothing until at least one client is added in lib/clients.ts.
 *
 * Each row holds its logos four times (two visible copies per half) so the
 * -50% loop never shows a gap, even on a wide screen with only five logos.
 * Under prefers-reduced-motion the rows stop, the repeat copies hide, and
 * the visible copies wrap into a still grid (globals.css, `.rg-lw`). The old
 * single strip froze in place there, which read as broken on iPhones with
 * Reduce Motion on.
 *
 * Each logo with a url is a real dofollow link out to the client's live
 * site — a small backlink for them, and proof for the visitor that the
 * work exists.
 */
export default function ClientMarquee() {
  if (CLIENTS.length === 0) return null;

  // Alternate clients between the rows so neither row is all one kind.
  const rows = [CLIENTS.filter((_, i) => i % 2 === 0), CLIENTS.filter((_, i) => i % 2 === 1)].filter(
    (r) => r.length > 0,
  );

  return (
    <div className="rg-lw">
      <p className="rg-marquee-label">Trusted by 150+ businesses across the U.S.</p>
      {rows.map((row, i) => (
        <div key={i} className="rg-lw-row">
          <div className="rg-lw-track" data-dir={i % 2 === 0 ? "left" : "right"}>
            <Pass clients={row} />
            {/* Repeat copies make the loop seamless. aria-hidden + inert so a
                screen reader meets each client once. */}
            <Pass clients={row} hidden />
            <Pass clients={row} hidden />
            <Pass clients={row} hidden />
          </div>
        </div>
      ))}
    </div>
  );
}

function Pass({ clients, hidden }: { clients: Client[]; hidden?: boolean }) {
  return (
    <div className="rg-lw-pass" aria-hidden={hidden || undefined} inert={hidden || undefined}>
      {clients.map((client) => {
        const inner = client.logo ? (
          <Image
            src={client.logo}
            alt={`${client.name} logo`}
            height={200}
            width={360}
            // next/image won't optimize SVG; serve those files as-is.
            unoptimized={client.logo.endsWith(".svg")}
            // Eager: lazy images inside a transformed, overflow-hidden track
            // load late or never on some phones, leaving blank gaps.
            loading="eager"
            className="rg-lw-img"
            style={{ ["--logo-mh" as string]: `${Math.round((client.maxHeight ?? 84) * 0.62)}px` }}
          />
        ) : (
          <span className="rg-logo-word">{client.name}</span>
        );

        // Clients without a url render as a plain tile, not a link.
        return client.url ? (
          <a
            key={client.name}
            href={client.url}
            target="_blank"
            rel="noopener"
            aria-label={`${client.name} — visit their website (opens in a new tab)`}
            className="rg-lw-tile"
          >
            {inner}
          </a>
        ) : (
          <span key={client.name} className="rg-lw-tile">
            {inner}
          </span>
        );
      })}
    </div>
  );
}
