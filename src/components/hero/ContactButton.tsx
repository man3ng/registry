"use client";

/**
 * Hero contact CTA — asks the PillDock to open its sheet
 * (the dock owns the sheet state, trap, and focus return).
 */

export default function ContactButton() {
  return (
    <button
      onClick={() =>
        window.dispatchEvent(new CustomEvent("registry:open-contact"))
      }
      className="rounded-full border border-stamp px-5 py-2.5 font-meta text-[11px] uppercase tracking-[0.12em] text-stamp transition-colors hover:bg-stamp hover:text-raised"
    >
      Contact
    </button>
  );
}
