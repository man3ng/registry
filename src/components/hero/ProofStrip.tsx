"use client";

/**
 * Proof strip — the metrics ledger row. The user count counts up once
 * when the strip scrolls into view, driven by direct DOM updates in the
 * animation callback (presentational only, no state). Server-rendered
 * markup already carries the final numbers, so the proof is there
 * with or without JS.
 */

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

const CELLS = [
  { label: "IMAGE VULNS CUT", value: "50–60%" },
  { label: "DEPLOY TIME", value: "Halved" },
  { label: "USERS SERVED", value: "1,500+" },
] as const;

export default function ProofStrip() {
  const ref = useRef<HTMLDivElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!inView || reduced) return;
    const controls = animate(0, 1500, {
      duration: 1.2,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        if (numRef.current) {
          numRef.current.textContent = `${Math.round(v).toLocaleString("en-US")}+`;
        }
      },
    });
    return () => controls.stop();
  }, [inView, reduced]);

  return (
    <section aria-label="Proof" ref={ref}>
      <div className="mx-auto w-full max-w-[900px] px-6">
        <div className="rule" />
      </div>
      <div className="mx-auto grid w-full max-w-[900px] grid-cols-1 px-6 sm:grid-cols-3">
        {CELLS.map((m, i) => (
          <div
            key={m.label}
            className={[
              "py-3 sm:py-7",
              i > 0 ? "border-t border-line sm:border-t-0 sm:border-l sm:pl-7" : "sm:pr-7",
            ].join(" ")}
          >
            <p className="meta">{m.label}</p>
            <p className="mt-2 font-display text-[clamp(24px,6.5vw,36px)] font-medium">
              {m.value === "1,500+" ? (
                <span ref={numRef}>1,500+</span>
              ) : (
                m.value
              )}
            </p>
          </div>
        ))}
      </div>
      <div className="mx-auto w-full max-w-[900px] px-6">
        <div className="rule" />
      </div>
    </section>
  );
}
