"use client";

/**
 * Visit stamps — the Registry remembers your audit. Opening a case marks it;
 * its ledger row carries a small "REVIEWED · 06 DEC" chip from then on.
 * Per-visitor state in localStorage; SSR renders nothing until hydration.
 */

import { useEffect, useSyncExternalStore } from "react";

const KEY = "registry:visited";
const MONTHS = [
  "JAN",
  "FEB",
  "MAR",
  "APR",
  "MAY",
  "JUN",
  "JUL",
  "AUG",
  "SEP",
  "OCT",
  "NOV",
  "DEC",
];

type Visits = Record<string, string>;
let cache: Visits | null = null;
const listeners = new Set<() => void>();

function read(): Visits {
  if (cache === null) {
    try {
      cache = JSON.parse(window.localStorage.getItem(KEY) ?? "{}") as Visits;
    } catch {
      cache = {};
    }
  }
  return cache;
}

export const visits = {
  subscribe(l: () => void) {
    listeners.add(l);
    return () => {
      listeners.delete(l);
    };
  },
  get(): Visits {
    return read();
  },
  mark(slug: string) {
    const today = new Date().toISOString().slice(0, 10);
    const current = read();
    if (current[slug] === today) return; // already stamped today
    cache = { ...current, [slug]: today };
    window.localStorage.setItem(KEY, JSON.stringify(cache));
    listeners.forEach((l) => l());
  },
};

/** Mount on a case page — records the visit. Renders nothing. */
export function VisitMarker({ slug }: { slug: string }) {
  useEffect(() => {
    visits.mark(slug);
  }, [slug]);
  return null;
}

/** Inline chip for ledger rows — appears once the case has been opened. */
export function RowStamp({ slug }: { slug: string }) {
  const v = useSyncExternalStore<Visits>(
    visits.subscribe,
    visits.get,
    (): Visits => ({}),
  );
  const date = v[slug];
  if (!date) return null;
  const [, m, d] = date.split("-");
  return (
    <span
      aria-hidden="true"
      className="ml-1.5 font-meta text-[10.5px] font-medium uppercase tracking-[0.12em] text-validate"
    >
      · Reviewed {MONTHS[Number(m) - 1]} {d}
    </span>
  );
}
