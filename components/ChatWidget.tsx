"use client";

import { useEffect } from "react";

/** Seconds to wait before loading the GHL chat bubble, so its greeting pop-up doesn't cover the page (e.g. the first plan card on phones) on arrival. */
const DELAY_MS = 10_000;

export default function ChatWidget() {
  useEffect(() => {
    const t = window.setTimeout(() => {
      if (document.querySelector("script[data-widget-id]")) return;
      const s = document.createElement("script");
      s.src = "https://widgets.leadconnectorhq.com/loader.js";
      s.async = true;
      s.dataset.resourcesUrl = "https://widgets.leadconnectorhq.com/chat-widget/loader.js";
      s.dataset.widgetId = "6a2d06d49cb8f1e129b49b63";
      s.dataset.source = "WEB_USER";
      document.body.appendChild(s);
    }, DELAY_MS);
    return () => window.clearTimeout(t);
  }, []);
  return null;
}
