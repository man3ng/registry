"use client";

/**
 * The Inspector — a liquid-glass lens that trails the cursor, refracting and
 * magnifying the record beneath it. The Registry's detective moment: you're
 * looking through the case file.
 *
 * Discipline (spec §5 rules still apply):
 * - fine pointers only; never renders under prefers-reduced-motion
 * - initializes on the FIRST pointer move, never at load (LCP/LH untouched)
 * - pointer-events: none — the lens is an instrument, not an obstacle
 * - destroyed on unmount; liquid-gl is dynamically imported (code-split)
 */

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";

const SIZE = 132;

export default function InspectLens() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(false);
  const lensRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const sx = useSpring(x, { stiffness: 240, damping: 24, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 240, damping: 24, mass: 0.6 });

  // Wake on the first pointer move (desktop pointers only).
  useEffect(() => {
    if (reduced) return;
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      // track at rAF cadence; the spring smooths the rest
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        x.set(e.clientX);
        y.set(e.clientY);
      });
      if (!active) setActive(true);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, [reduced, active, x, y]);

  // Glassify once active. The import is code-split; init is post-pointer.
  useEffect(() => {
    if (!active || !lensRef.current) return;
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
        refraction: 0.035,
        bevelDepth: 0.14,
        bevelWidth: 0.5,
        frost: 0.5,
        magnify: 1.22,
        shadow: true,
        specular: true,
        tilt: false,
        draggable: false,
        interaction: "fluid",
        interactionStrength: 0.35,
        interactionRadius: 0.5,
        interactionViscosity: 0.7,
        reveal: "none",
        tint: "rgba(250, 246, 236, 0.10)",
      });
    });
    return () => {
      cancelled = true;
      instance?.destroy?.();
    };
  }, [active]);

  if (reduced) return null;

  return (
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
  );
}
