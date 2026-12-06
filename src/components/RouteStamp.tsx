"use client";

/**
 * RouteStamp — the big wow on every navigation: a giant registry stamp
 * slams over the page, then the paper wipes up to reveal the new route.
 * CSS-keyframed (no presence machinery), transform/opacity only,
 * skipped on first load, same-route clicks, and reduced motion.
 */

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

const LABELS: [RegExp, string][] = [
  [/^\/$/, "THE REGISTRY"],
  [/^\/work\/wardrobe-mixer/, "TRI-001"],
  [/^\/work\/datahub-devops/, "TRI-002"],
  [/^\/work\/servicenow-records/, "TRI-003"],
  [/^\/work/, "RECORDS"],
  [/^\/archive/, "ARCHIVE"],
  [/^\/notes\/.+/, "FIELD NOTE"],
  [/^\/notes/, "FIELD NOTES"],
  [/^\/about/, "THE REGISTRAR"],
];

export default function RouteStamp() {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const [prevPathname, setPrevPathname] = useState<string | null>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [stampedPath, setStampedPath] = useState<string | null>(null);

  // Route change -> derive the stamp label during render (no effect cascade).
  if (prevPathname !== pathname) {
    const isFirstRender = prevPathname === null;
    setPrevPathname(pathname);
    setLabel(
      isFirstRender || reduced
        ? null
        : (LABELS.find(([re]) => re.test(pathname))?.[1] ?? "FILED")
    );
    setStampedPath(isFirstRender || reduced ? null : pathname);
  }

  // Clear the stamp after the moment passes (async timer, effect-safe).
  useEffect(() => {
    if (!label) return;
    const t = setTimeout(() => setLabel(null), 640);
    return () => clearTimeout(t);
  }, [label, stampedPath]);

  if (!label) return null;

  return (
    <div key={pathname + label} className="route-stamp" aria-hidden="true">
      <div className="route-stamp-ink">
        <span className="route-stamp-label">{label}</span>
      </div>
    </div>
  );
}
