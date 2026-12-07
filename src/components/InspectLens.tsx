"use client";

/**
 * The Inspector — a liquid-glass magnifier that trails the cursor, refracting
 * and magnifying the record beneath it. The Registry's detective moment.
 *
 * Discipline (spec §5 rules still apply):
 * - fine pointers only; never renders under prefers-reduced-motion
 * - initializes on the FIRST pointer move, never at load (LCP/LH untouched)
 * - pointer-events: none — the lens is an instrument, not an obstacle
 * - a small fixed toggle (bottom-right) disables it; the choice persists via
 *   localStorage and defaults to ON
 * - destroyed on unmount; liquid-gl is dynamically imported (code-split)
 */

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
} from "motion/react";

const SIZE = 118;
const STORE_KEY = "registry:lens";

// Deterministic reduced-motion read (motion's useReducedMotion proved
// unreliable under PPR hydration): subscribe to the media query itself.
const rmListeners = new Set<() => void>();
const reducedMotion = {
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

// Fine-pointer read: the Inspector (lens + toggle) exists only where it can
// run — touch devices never see the toggle, so it can't obscure the dock.
const fpListeners = new Set<() => void>();
const finePointer = {
  subscribe(l: () => void) {
    fpListeners.add(l);
    const mq = window.matchMedia("(pointer: fine)");
    const onChange = () => fpListeners.forEach((f) => f());
    mq.addEventListener("change", onChange);
    return () => {
      fpListeners.delete(l);
      mq.removeEventListener("change", onChange);
    };
  },
  get(): boolean {
    return window.matchMedia("(pointer: fine)").matches;
  },
};

// The lens preference is a tiny external store: default ON, remembered
// opt-out in localStorage, SSR-safe via getServerSnapshot.
const listeners = new Set<() => void>();
let cached: boolean | null = null;
const lensStore = {
  subscribe(l: () => void) {
    listeners.add(l);
    return () => {
      listeners.delete(l);
    };
  },
  get(): boolean {
    if (cached === null) {
      cached = window.localStorage.getItem(STORE_KEY) !== "off";
    }
    return cached;
  },
  set(next: boolean) {
    cached = next;
    window.localStorage.setItem(STORE_KEY, next ? "on" : "off");
    listeners.forEach((l) => l());
  },
};

export default function InspectLens() {
  const reduced = useSyncExternalStore(
    reducedMotion.subscribe,
    reducedMotion.get,
    () => false,
  );
  const enabled = useSyncExternalStore(
    lensStore.subscribe,
    lensStore.get,
    () => true,
  );
  const fine = useSyncExternalStore(
    finePointer.subscribe,
    finePointer.get,
    () => false,
  );
  const [active, setActive] = useState(false);
  const lensRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const sx = useSpring(x, { stiffness: 300, damping: 28, mass: 0.55 });
  const sy = useSpring(y, { stiffness: 300, damping: 28, mass: 0.55 });

  // Wake on the first pointer move (desktop pointers only, only when enabled).
  useEffect(() => {
    if (reduced || !enabled) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      // track at rAF cadence; the spring smooths the rest
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        x.set(e.clientX);
        y.set(e.clientY);
      });
      if (!active && enabled) setActive(true);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, [reduced, active, enabled, x, y]);

  // Glassify once active and enabled. Clear glass: a magnifier must be
  // readable, not frosted — the frost was the "weird".
  useEffect(() => {
    if (!active || !enabled || !lensRef.current) return;
    let instance: { destroy?: () => void } | null = null;
    let cancelled = false;
    import("liquid-gl").then(() => {
      if (cancelled || !lensRef.current) return;
      const liquidGL = (window as unknown as { liquidGL?: (o: object) => { destroy?: () => void } })
        .liquidGL;
      if (!liquidGL) return;
      instance = liquidGL({
        target: "#inspect-lens",
        snapshot: "body",
        // thin glass: a fat bevel band samples content from OUTSIDE the
        // footprint, so blank-paper hovers still showed rim ghost-letters
        refraction: 0.012,
        bevelDepth: 0.08,
        bevelWidth: 0.22,
        frost: 0.08,
        magnify: 1.18,
        shadow: true,
        specular: true,
        tilt: false,
        draggable: false,
        interaction: "fluid",
        interactionStrength: 0.18,
        interactionRadius: 0.45,
        interactionViscosity: 0.8,
        reveal: "none",
        tint: "rgba(250, 246, 236, 0.06)",
      });
    });
    return () => {
      cancelled = true;
      instance?.destroy?.();
    };
  }, [active, enabled]);

  const toggle = () => {
    lensStore.set(!enabled);
  };

  if (reduced || !fine) return null;

  return (
    <>
      {/* the lens itself — only while the visitor keeps it on */}
      {enabled && (
        <motion.div
          ref={lensRef}
          id="inspect-lens"
          aria-hidden="true"
          className="pointer-events-none fixed left-0 top-0 z-[70] rounded-full"
          style={{
            x: sx,
            y: sy,
            width: SIZE,
            height: SIZE,
            marginLeft: -SIZE / 2,
            marginTop: -SIZE / 2,
          }}
        />
      )}

      {/* the toggle — a small registry control, bottom-right */}
      <button
        type="button"
        onClick={toggle}
        aria-pressed={enabled}
        title="Inspector lens (magnifier)"
        className="meta fixed bottom-[calc(env(safe-area-inset-bottom,0px)+84px)] right-4 z-[60] flex items-center gap-2 rounded-full border border-line bg-paper-raised/90 px-3 py-1.5 text-[10.5px] tracking-[0.14em] text-ink/70 transition-colors hover:border-ink/40 hover:text-ink sm:bottom-[calc(env(safe-area-inset-bottom,0px)+14px)]"
      >
        <span
          aria-hidden="true"
          className={`h-1.5 w-1.5 rounded-full ${
            enabled ? "bg-validate" : "bg-ink/25"
          }`}
        />
        Lens {enabled ? "On" : "Off"}
      </button>
    </>
  );
}
