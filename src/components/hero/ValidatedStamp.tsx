"use client";

/**
 * VALIDATED stamp — slams onto the statement and settles.
 * Server renders the final state (visible without JS);
 * the slam (stiffness 420, damping 26) only plays when motion is allowed.
 */

import { useEffect } from "react";
import { motion, useAnimationControls, useReducedMotion } from "motion/react";

export default function ValidatedStamp() {
  const controls = useAnimationControls();
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    controls.start({
      scale: [1.22, 1],
      rotate: [-11, -7],
      opacity: [0, 1],
      transition: { type: "spring", stiffness: 420, damping: 26, delay: 0.9 },
    });
  }, [controls, reduced]);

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
