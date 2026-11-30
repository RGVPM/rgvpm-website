"use client";
import { useRef, useState } from "react";

/**
 * A block of text a spa will paste somewhere (a text script, an FAQ answer,
 * a page section) with a Copy button. [Bracketed] fill-ins are highlighted.
 *
 * Copy uses the Clipboard API. Where that is blocked (older browsers, http,
 * some in-app browsers) it selects the text instead so the visitor can copy
 * it by hand.
 */
export default function CopyBlock({ label, text }: { label: string; text: string }) {
  const textRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "copied" | "selected">("idle");
  const timer = useRef<number | undefined>(undefined);

  function selectText() {
    const el = textRef.current;
    if (!el) return;
    try {
      const range = document.createRange();
      range.selectNodeContents(el);
      const sel = window.getSelection();
      sel?.removeAllRanges();
      sel?.addRange(range);
    } catch {
      /* nothing else to try */
    }
  }

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      selectText();
      setState("selected");
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 2400);
  }

  const parts = text.split(/(\[[^\]]+\])/g);

  return (
    <div className="ft-copy">
      <div className="ft-copy-head">
        <span className="ft-copy-label">{label}</span>
        <button type="button" className="ft-copy-btn" onClick={onCopy} aria-label={`Copy: ${label}`}>
          {state === "copied" ? "Copied" : state === "selected" ? "Selected, now copy" : "Copy"}
        </button>
      </div>
      <div ref={textRef} className="ft-copy-text">
        {parts.map((p, i) =>
          /^\[[^\]]+\]$/.test(p) ? (
            <span key={i} className="ft-fill">{p}</span>
          ) : (
            <span key={i}>{p}</span>
          ),
        )}
      </div>
      <span className="ft-sr" role="status" aria-live="polite">
        {state === "copied" ? "Copied to clipboard" : state === "selected" ? "Text selected. Press copy on your device." : ""}
      </span>
    </div>
  );
}
