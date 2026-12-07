"use client";

/**
 * FX — the visitor's kill switch for motion. Compact 58px chip (rail-width on
 * desktop, bottom-left in the bar's reserved zone on mobile; z-30 puts it
 * under the contact scrim). Toggles `html.effects-off`, which freezes every
 * CSS animation/transition sitewide; JS-spring components read the same store
 * and skip their motion. Hidden under prefers-reduced-motion (CSS already
 * enforces calm there).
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
      aria-label={`FX — page effects ${on ? "on" : "off"}, click to toggle`}
      title="Page motion and transitions"
      className="effects-switch meta fixed bottom-[calc(env(safe-area-inset-bottom,0px)+84px)] left-4 z-30 flex h-8 w-[58px] items-center justify-center gap-1.5 rounded-[2px] border border-ink/25 bg-raised text-[10.5px] tracking-[0.14em] text-ink/70 transition-colors hover:border-ink/40 hover:text-ink sm:bottom-auto sm:left-auto sm:right-3 sm:top-[calc(50%+178px)]"
    >
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full ${
          on ? "bg-validate" : "bg-ink/25"
        }`}
      />
      FX
    </button>
  );
}
