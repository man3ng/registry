"use client";

/**
 * EFFECTS ON/OFF — the visitor's kill switch for motion, bottom-right.
 * Toggles `html.effects-off`, which freezes every CSS animation/transition
 * sitewide; JS-spring components read the same store and skip their motion.
 * Hidden under prefers-reduced-motion (CSS already enforces calm there).
 */

import { useEffect, useSyncExternalStore } from "react";
import { effectsStore, reducedMotion } from "@/lib/effectsStore";

export default function EffectsSwitch() {
  const on = useSyncExternalStore(
    effectsStore.subscribe,
    effectsStore.get,
    () => true,
  );
  const reduced = useSyncExternalStore(
    reducedMotion.subscribe,
    reducedMotion.get,
    () => false,
  );

  useEffect(() => {
    document.documentElement.classList.toggle("effects-off", !on);
  }, [on]);

  if (reduced) return null;

  return (
    <button
      type="button"
      onClick={() => effectsStore.set(!on)}
      aria-pressed={on}
      title="Page motion and transitions"
      className="effects-switch meta fixed bottom-[calc(env(safe-area-inset-bottom,0px)+84px)] right-4 z-[60] flex items-center gap-2 rounded-full border border-line bg-paper-raised/90 px-3 py-1.5 text-[10.5px] tracking-[0.14em] text-ink/70 transition-colors hover:border-ink/40 hover:text-ink sm:bottom-[calc(env(safe-area-inset-bottom,0px)+14px)]"
    >
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full ${
          on ? "bg-validate" : "bg-ink/25"
        }`}
      />
      Effects {on ? "On" : "Off"}
    </button>
  );
}
