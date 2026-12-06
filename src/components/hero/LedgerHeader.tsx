"use client";

/**
 * TRI-000 ledger header — types itself in after mount.
 * Server renders the full line (SSR text, no hydration mismatch);
 * the typewriter only replays when motion is allowed.
 * The accessible name lives in an sr-only span; the typed
 * animation is aria-hidden (aria-label isn't allowed on plain <p>).
 */

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

const LINE = "ENTRY TRI-000 · VISITOR · STATUS: REVIEWING";

export default function LedgerHeader() {
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(LINE.length);
  const started = useRef(false);

  useEffect(() => {
    if (reduced || started.current) return;
    started.current = true;
    setShown(0);
    let timer = 0;
    let i = 0;
    const tick = () => {
      i += 1;
      setShown(i);
      if (i < LINE.length) {
        timer = window.setTimeout(tick, 22 + Math.random() * 26);
      }
    };
    timer = window.setTimeout(tick, 350);
    return () => window.clearTimeout(timer);
  }, [reduced]);

  return (
    <p className="meta meta-hero">
      <span className="sr-only">{LINE}</span>
      <span aria-hidden="true">{LINE.slice(0, shown)}</span>
      <span aria-hidden="true" className="inline-block w-[0.55em] translate-y-[0.5px]">
        {shown < LINE.length && (
          <span className="inline-block h-[1em] w-[2px] bg-soft" />
        )}
      </span>
    </p>
  );
}
