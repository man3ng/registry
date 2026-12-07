"use client";

/**
 * VALIDATED stamp — slams onto the statement and settles.
 * Server renders the final state (visible without JS);
 * the slam (stiffness 420, damping 26) only plays when motion is allowed.
 *
 * v1.7: the landing angle is seeded from the build hash — every release the
 * stamp lands a little differently, like a real hand-stamp per printing.
 * Typing "qc" anywhere re-slams it (the colophon hints at this).
 */

import { useEffect, useSyncExternalStore } from "react";
import { motion, useAnimationControls, useReducedMotion } from "motion/react";
import { effectsStore } from "@/lib/effectsStore";
import buildStamp from "@/generated/buildStamp.json";

function seededOffset(seed: string): number {
  let h = 0;
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) | 0;
  return ((Math.abs(h) % 5) - 2) / 2; // -1 .. 1
}

export default function ValidatedStamp() {
  const controls = useAnimationControls();
  const reduced = useReducedMotion();
  const effectsOn = useSyncExternalStore(
    effectsStore.subscribe,
    effectsStore.get,
    () => true,
  );

  const settle = -7 + seededOffset(buildStamp.sha);
  const raised = settle - 4;

  useEffect(() => {
    if (reduced || !effectsOn) return;
    controls.start({
      scale: [1.22, 1],
      rotate: [raised, settle],
      opacity: [0, 1],
      transition: { type: "spring", stiffness: 420, damping: 26, delay: 0.9 },
    });
    const onQc = () =>
      controls.start({
        scale: [1.3, 1],
        rotate: [raised - 3, settle],
        opacity: [0, 1],
        transition: { type: "spring", stiffness: 420, damping: 26 },
      });
    window.addEventListener("registry:qc", onQc);
    return () => window.removeEventListener("registry:qc", onQc);
  }, [controls, reduced, effectsOn, raised, settle]);

  return (
    <motion.span
      animate={controls}
      initial={false}
      className="stamp-chip stamp-hero"
    >
      Validated
    </motion.span>
  );
}
