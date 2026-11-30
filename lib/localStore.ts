"use client";
import { useCallback, useSyncExternalStore } from "react";

/**
 * A tiny localStorage-backed string store for client components.
 *
 * Every read and write is wrapped in try/catch: storage can be blocked
 * (private windows, strict cookie settings) and must never break the page.
 * When it is, values live in memory for the rest of the visit instead.
 * useSyncExternalStore keeps server HTML and the first client render in
 * step (the server snapshot is always ""), so there is no hydration mismatch.
 */

const memory = new Map<string, string>();
const EVENT = "rgvpm-local-store";

function read(key: string): string {
  try {
    const v = window.localStorage.getItem(key);
    if (v !== null) return v;
  } catch {
    /* storage blocked: fall back to memory */
  }
  return memory.get(key) ?? "";
}

function write(key: string, value: string): void {
  memory.set(key, value);
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* storage blocked or full: memory still holds it for this visit */
  }
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(onChange: () => void): () => void {
  window.addEventListener("storage", onChange);
  window.addEventListener(EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(EVENT, onChange);
  };
}

export function useLocalString(key: string): [string, (value: string) => void] {
  const value = useSyncExternalStore(
    subscribe,
    () => read(key),
    () => "",
  );
  const set = useCallback((v: string) => write(key, v), [key]);
  return [value, set];
}

/** One flag unlocks every free template on this device. */
export const FREE_TEMPLATES_UNLOCK_KEY = "rgvpm_free_templates_unlocked";
