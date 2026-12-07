"use client";

/**
 * DockGlass — true liquid glass on the Pill, where it belongs: a pane content
 * scrolls UNDER and gets bent by. Init is interaction-gated (first scroll or
 * pointer move, then idle) so Lighthouse/load never touch WebGPU; fine-pointer
 * only; skips under reduced-motion and honors EFFECTS OFF (static CSS frosted
 * blur is the permanent fallback).
 */

import { useEffect, useSyncExternalStore } from "react";
import { effectsStore, reducedMotion } from "@/lib/effectsStore";

export default function DockGlass() {
  const effectsOn = useSyncExternalStore(
    effectsStore.subscribe,
    effectsStore.get,
    () => true,
  );
  const reduced = useSyncExternalStore(
    reducedMotion.subscribe,
    reducedMotion.get,
    () => false,
  );

  useEffect(() => {
    if (reduced || !effectsOn) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    let instance: { destroy?: () => void } | null = null;
    let cancelled = false;
    let armed = false;

    const init = () => {
      if (armed || cancelled) return;
      armed = true;
      const start = () => {
        if (cancelled) return;
        import("liquid-gl").then(() => {
          if (cancelled) return;
          const liquidGL = (window as unknown as {
            liquidGL?: (o: object) => { destroy?: () => void };
          }).liquidGL;
          if (!liquidGL || !document.querySelector(".dock")) return;
          instance = liquidGL({
            target: ".dock",
            snapshot: "body",
            refraction: 0.014,
            bevelDepth: 0.06,
            bevelWidth: 0.18,
            frost: 0.1,
            magnify: 1,
            shadow: false,
            specular: true,
            tilt: false,
            draggable: false,
            interaction: "none",
            reveal: "none",
            tint: "rgba(250, 246, 236, 0.08)",
          });
        });
      };
      if (typeof window.requestIdleCallback === "function") {
        window.requestIdleCallback(() => start(), { timeout: 1600 });
      } else {
        window.setTimeout(() => start(), 1200);
      }
    };

    const onScroll = () => init();
    const onPointer = () => init();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });
    return () => {
      cancelled = true;
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointer);
      instance?.destroy?.();
    };
  }, [reduced, effectsOn]);

  return null;
}
