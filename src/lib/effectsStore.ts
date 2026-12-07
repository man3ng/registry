"use client";

/**
 * Shared visitor-preference stores (SSR-safe via useSyncExternalStore).
 */

// EFFECTS — global motion kill switch (default on, remembered).
const EFFECTS_KEY = "registry:effects";
const effectsListeners = new Set<() => void>();
export const effectsStore = {
  subscribe(l: () => void) {
    effectsListeners.add(l);
    return () => {
      effectsListeners.delete(l);
    };
  },
  get(): boolean {
    return window.localStorage.getItem(EFFECTS_KEY) !== "off";
  },
  set(next: boolean) {
    window.localStorage.setItem(EFFECTS_KEY, next ? "on" : "off");
    effectsListeners.forEach((l) => l());
  },
};

// REDUCED MOTION — deterministic matchMedia read (motion's useReducedMotion
// reported false under PPR hydration while the query matched; verified 12-06).
const rmListeners = new Set<() => void>();
export const reducedMotion = {
  subscribe(l: () => void) {
    rmListeners.add(l);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => rmListeners.forEach((f) => f());
    mq.addEventListener("change", onChange);
    return () => {
      rmListeners.delete(l);
      mq.removeEventListener("change", onChange);
    };
  },
  get(): boolean {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  },
};
