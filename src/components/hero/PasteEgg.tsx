"use client";

/**
 * The Paste Gate — the visitor's one allowed attack (opus-hybrid spec).
 * Ctrl/Cmd+V lifts "past" out of the headline, leaving a flagged
 * [▮ UNVERIFIED] gap; the gate then slams it back, stamps a red "ed" onto it
 * and strikes "me", so the record reads "Bad data doesn't get pasted." —
 * the thesis in the visitor's own action — before everything restores and
 * the VALIDATED stamp re-slams. Transitions (not keyframes) drive the states,
 * so prefers-reduced-motion gets instant swaps with the full story intact;
 * EFFECTS OFF skips the flourish entirely. Renders the citation chip (real
 * DOM — null-rendering client components are pruned from static-export
 * hydration).
 */

import { useEffect, useRef, useSyncExternalStore } from "react";
import { effectsStore } from "@/lib/effectsStore";

const T_LIFT = 0;
const T_CATCH = 900;
const T_REVERSE = 2600;
const T_RESTORE = 2800;
const T_CHIP_OUT = 3400;
const COOLDOWN = 5000;

export default function PasteEgg() {
  const effectsOn = useSyncExternalStore(
    effectsStore.subscribe,
    effectsStore.get,
    () => true,
  );
  const chipRef = useRef<HTMLParagraphElement>(null);
  const busy = useRef(false);

  useEffect(() => {
    if (!effectsOn) return;

    const timers: number[] = [];
    const later = (fn: () => void, ms: number) =>
      timers.push(window.setTimeout(fn, ms));

    const onKey = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== "v") return;
      const t = e.target as HTMLElement | null;
      if (
        t &&
        (t.tagName === "INPUT" ||
          t.tagName === "TEXTAREA" ||
          t.isContentEditable)
      ) {
        return; // a real paste target — let it be
      }
      if (busy.current) return;

      const masks = [...document.querySelectorAll<HTMLElement>(".word-mask")];
      const pastMask = masks.find((m) => m.textContent?.trim() === "past");
      const meMask = masks.find((m) => m.textContent?.trim() === "me.");
      if (!pastMask || !meMask) return;

      busy.current = true;
      e.preventDefault();

      const word = pastMask.querySelector<HTMLElement>(".word-rise");

      // marker: the flagged gap the corruption leaves behind
      const marker = document.createElement("span");
      marker.className = "egg-marker";
      marker.setAttribute("aria-hidden", "true");
      marker.innerHTML =
        '[<span class="egg-caret">\u25ae</span>' +
        '<span class="egg-unverified">unverified</span>]';

      // the stamped suffix
      const ed = document.createElement("span");
      ed.className = "egg-ed";
      ed.setAttribute("aria-hidden", "true");
      ed.textContent = "ed";

      // 1. the paste lands: "past" lifts away, the gap is flagged
      later(() => {
        word?.classList.add("egg-word-out");
        pastMask.classList.add("egg-collapsed");
        pastMask.after(marker);
        requestAnimationFrame(() => marker.classList.add("egg-marker-on"));
      }, T_LIFT);

      // 2. the gate catches it: word back, "ed" stamped, "me" struck
      later(() => {
        marker.classList.remove("egg-marker-on");
        pastMask.classList.remove("egg-collapsed");
        word?.classList.remove("egg-word-out");
        word?.classList.add("egg-word-return");
        window.setTimeout(() => marker.remove(), 250);
        window.setTimeout(() => {
          word?.appendChild(ed);
          meMask.classList.add("egg-struck");
          chipRef.current?.classList.add("egg-chip-on");
        }, 220);
      }, T_CATCH);

      // 3. the record corrects itself
      later(() => {
        ed.classList.add("egg-ed-out");
        meMask.classList.remove("egg-struck");
        meMask.classList.add("egg-unstruck");
      }, T_REVERSE);

      // 4. restored + re-validated
      later(() => {
        ed.remove();
        word?.classList.remove("egg-word-return");
        meMask.classList.remove("egg-unstruck");
        window.dispatchEvent(new CustomEvent("registry:qc"));
      }, T_RESTORE);

      later(() => chipRef.current?.classList.remove("egg-chip-on"), T_CHIP_OUT);
      later(() => {
        busy.current = false;
      }, COOLDOWN);
    };

    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [effectsOn]);

  return (
    <p
      ref={chipRef}
      aria-live="polite"
      className="egg-chip meta absolute right-0 top-full mt-3 whitespace-nowrap rounded-[2px] border border-stamp/50 bg-raised px-2.5 py-1.5 text-[10.5px] tracking-[0.14em] text-stamp"
    >
      Paste rejected — input validated at source
    </p>
  );
}
