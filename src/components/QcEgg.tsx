"use client";

/**
 * QC easter egg — type "qc" anywhere and the stamps re-slam. Keyboard-only,
 * invisible until discovered; the colophon hints at it.
 */

import { useEffect } from "react";

export default function QcEgg() {
  useEffect(() => {
    let buffer = "";
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (
        t &&
        (t.tagName === "INPUT" ||
          t.tagName === "TEXTAREA" ||
          t.isContentEditable)
      ) {
        return;
      }
      if (e.key.length !== 1) return;
      buffer = (buffer + e.key.toLowerCase()).slice(-2);
      if (buffer === "qc") {
        buffer = "";
        window.dispatchEvent(new CustomEvent("registry:qc"));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return null;
}
