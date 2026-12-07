"use client";

/**
 * VALIDATED stamp — slams onto the statement and settles.
 * Server renders the final state (visible without JS);
 * the slam (stiffness 420, damping 26) only plays when motion is allowed.
 */

import { useEffect, useSyncExternalStore } from "react";
import { motion, useAnimationControls, useReducedMotion } from "motion/react";
import { effectsStore } from "@/lib/effectsStore";

export default function ValidatedStamp() {
  const controls = useAnimationControls();
  const reduced = useReducedMotion();
  const effectsOn = useSyncExternalStore(
    effectsStore.subscribe,
    effectsStore.get,
    () => true,
  );

  useEffect(() => {
    if (reduced || !effectsOn) return;
    controls.start({
      scale: [1.22, 1],
      rotate: [-11, -7],
      opacity: [0, 1],
      transition: { type: "spring", stiffness: 420, damping: 26, delay: 0.9 },
    });
  }, [controls, reduced, effectsOn]);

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
