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
  {
    label: "IMAGE VULNS CUT",
    value: "50–60%",
    note: "scanned container images",
    count: null,
  },
  {
    label: "DEPLOY TIME",
    value: "Halved",
    note: "CI/CD pipeline builds",
    count: null,
  },
  {
    label: "USERS SERVED",
    value: "1,500+",
    note: "ResNet campus support",
    count: 1500 as number | null,
  },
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
              "py-2.5 sm:py-7",
              i > 0 ? "border-t border-line sm:border-t-0 sm:border-l sm:pl-7" : "sm:pr-7",
            ].join(" ")}
          >
            <p className="meta">{m.label}</p>
            <p className="mt-2 font-display text-[clamp(22px,6vw,36px)] font-medium">
              {m.count ? (
                <>
                  <span className="sr-only">{m.value}</span>
                  <span aria-hidden="true" ref={numRef}>
                    {m.value}
                  </span>
                </>
              ) : (
                m.value
              )}
            </p>
            <p className="mt-1.5 text-[12.5px] leading-snug text-soft">{m.note}</p>
          </div>
        ))}
      </div>
      <div className="mx-auto w-full max-w-[900px] px-6">
        <div className="rule" />
      </div>
    </section>
  );
}
