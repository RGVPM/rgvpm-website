"use client";
import { useMemo } from "react";
import FreeTemplateGate from "@/components/FreeTemplateGate";
import { useLocalString } from "@/lib/localStore";
import { GBP_GROUPS, GBP_FREE_GROUPS, GBP_TOTAL, type GbpGroup } from "@/lib/gbpChecklist";

/**
 * The Google Business Profile checklist: real checkboxes, saved in
 * localStorage (via useLocalString, which wraps every access in try/catch),
 * with a running "12 of 40 done" count. The first groups are free; the rest
 * sit behind the shared email gate but stay in the HTML.
 */

const STORAGE_KEY = "rgvpm_gbp_checklist";

/** Running number for each item across every group (1 to 40). */
const NUMBER = new Map(GBP_GROUPS.flatMap((g) => g.items).map((item, i) => [item.id, i + 1]));

function parse(raw: string): Set<string> {
  if (!raw) return new Set();
  try {
    const arr: unknown = JSON.parse(raw);
    return new Set(Array.isArray(arr) ? arr.filter((x): x is string => typeof x === "string") : []);
  } catch {
    return new Set();
  }
}

export default function GbpChecklist({ slug, title }: { slug: string; title: string }) {
  const [raw, setRaw] = useLocalString(STORAGE_KEY);
  const checked = useMemo(() => parse(raw), [raw]);
  const done = GBP_GROUPS.reduce((s, g) => s + g.items.filter((i) => checked.has(i.id)).length, 0);

  function toggle(id: string) {
    const next = new Set(checked);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setRaw(JSON.stringify([...next]));
  }

  function reset() {
    if (done === 0) return;
    if (!window.confirm("Clear all your checkmarks?")) return;
    setRaw("[]");
  }

  const groupBlock = (g: GbpGroup) => {
    const groupDone = g.items.filter((i) => checked.has(i.id)).length;
    return (
      <div key={g.title}>
        <h2 className="rg-display ft-group-title">
          {g.title}
          <span className="ft-group-count">
            {groupDone}/{g.items.length}
          </span>
        </h2>
        <ul className="ft-checks">
          {g.items.map((item) => {
            const id = `gbp-${item.id}`;
            return (
              <li key={item.id} className="ft-check">
                <label className="ft-check-row" htmlFor={id}>
                  <input id={id} type="checkbox" checked={checked.has(item.id)} onChange={() => toggle(item.id)} />
                  <span>
                    {NUMBER.get(item.id)}. {item.text}
                  </span>
                </label>
                <details>
                  <summary>Why this matters</summary>
                  <p>{item.why}</p>
                </details>
              </li>
            );
          })}
        </ul>
      </div>
    );
  };

  const free = GBP_GROUPS.slice(0, GBP_FREE_GROUPS).map(groupBlock);
  const locked = GBP_GROUPS.slice(GBP_FREE_GROUPS).map(groupBlock);
  const lockedItems = GBP_GROUPS.slice(GBP_FREE_GROUPS).reduce((s, g) => s + g.items.length, 0);

  return (
    <>
      <div className="ft-progress" role="status" aria-live="polite">
        <span className="ft-progress-count">
          {done} of {GBP_TOTAL} done
        </span>
        <span className="ft-progress-bar" aria-hidden="true">
          <span style={{ width: `${(done / GBP_TOTAL) * 100}%` }} />
        </span>
        <button type="button" className="ft-progress-reset" onClick={reset}>
          Clear
        </button>
      </div>
      <FreeTemplateGate
        slug={slug}
        title={title}
        lockedCount={`the other ${lockedItems} checks`}
        free={<>{free}</>}
        locked={<>{locked}</>}
      />
    </>
  );
}
