"use client";
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";

export interface PlanChip {
  /** DOM id of the card the chip jumps to. */
  id: string;
  label: string;
  price: string;
}

/**
 * The plan cards' wrapper. On desktop it is the plain three-column grid. On
 * phones (<= 720px, see globals.css `.rg-plan-row*`) it becomes a swipe row with
 * three chips above it that jump to each card, and the chip for the card in
 * view is marked current. Without JS the chips are ordinary anchor links.
 */
export default function PlanRow({ chips, children }: { chips: PlanChip[]; children: ReactNode }) {
  const rowRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(chips[0]?.id);

  // Mark the chip whose card is mostly in view inside the row.
  useEffect(() => {
    const row = rowRef.current;
    if (!row || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { root: row, threshold: 0.6 },
    );
    chips.forEach((c) => {
      const el = document.getElementById(c.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [chips]);

  const jump = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    const card = document.getElementById(id);
    if (!card) return;
    e.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    card.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest", inline: "center" });
    card.focus({ preventScroll: true });
    setActive(id);
  };

  return (
    <>
      <ul className="rg-plan-chips" aria-label="Jump to a plan">
        {chips.map((c) => (
          <li key={c.id}>
            <a
              href={`#${c.id}`}
              className="rg-plan-chip"
              aria-current={active === c.id ? "true" : undefined}
              onClick={(e) => jump(e, c.id)}
            >
              <span>{c.label}</span>
              <strong>{c.price}</strong>
            </a>
          </li>
        ))}
      </ul>
      <p className="rg-plan-swipe">
        Swipe to see all {chips.length} plans <span aria-hidden="true">→</span>
      </p>
      <div ref={rowRef} className="rg-plan-grid rg-plan-grid--three rg-plan-row">
        {children}
      </div>
    </>
  );
}
