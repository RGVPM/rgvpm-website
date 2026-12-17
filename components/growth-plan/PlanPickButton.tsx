"use client";

import type { PlanId } from "@/lib/site";

/** Fired on window when a plan card's button is pressed; GrowthPlanFlow listens. */
export const PICK_PLAN_EVENT = "gp:pick-plan";

/**
 * "This one sounds right" on a /growth-plan plan card: pre-selects the plan in
 * the pre-call form and scrolls to it. The form owns the state, so this only
 * sends an event; with JS off it is still a plain link to the form.
 */
export default function PlanPickButton({ planId, planName, featured }: { planId: PlanId; planName: string; featured?: boolean }) {
  return (
    <a
      href="#gp-form"
      className={featured ? "gp-btn gp-plan-btn" : "gp-btn gp-btn--ghost gp-plan-btn"}
      aria-label={`${planName} sounds right: go to the form`}
      onClick={() => window.dispatchEvent(new CustomEvent(PICK_PLAN_EVENT, { detail: planId }))}
    >
      This one sounds right <span aria-hidden="true">→</span>
    </a>
  );
}
