"use client";
import { useState, type ReactNode } from "react";

/**
 * Show / hide on phones only. On desktop globals.css hides the button and
 * always shows the content, so it reads the same with JS off. On phones
 * (<= 720px) the content stays closed until the button opens it.
 */
export default function MobileMore({
  id,
  label,
  openLabel = label,
  className = "",
  children,
}: {
  /** DOM id of the content, for aria-controls. */
  id: string;
  label: string;
  /** Button text while open; defaults to `label`. */
  openLabel?: string;
  className?: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`rg-more ${className}`} data-open={open}>
      <button type="button" className="rg-more-btn" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        {open ? openLabel : label}
        <span className="rg-more-icon" aria-hidden="true">+</span>
      </button>
      <div id={id} className="rg-more-body">
        {children}
      </div>
    </div>
  );
}
