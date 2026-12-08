import type { Metadata } from "next";
import Link from "next/link";
import { getNotes } from "@/lib/notes";

export const metadata: Metadata = {
  title: "Field Notes — Tri Nguyen, The Registry",
  description:
    "Build logs and field notes from the work: design-system rebuilds, spec'ing this site, replica-kit quality control.",
};

export default function NotesPage() {
  const notes = getNotes();

  return (
    <main
      id="main"
      className="mx-auto w-full max-w-[640px] px-6 pb-[calc(env(safe-area-inset-bottom)+110px)] pt-24"
    >
      <p className="meta">Field notes</p>
      <h1 className="mt-4 font-display text-[clamp(30px,5vw,44px)] font-medium leading-tight">
        Notes from the workbench.
      </h1>
      <p className="mt-4 max-w-[62ch] text-[15px] leading-[1.65] text-ink/80">
        How things were built, what broke, and what the hobby teaches about
        quality control.
      </p>
      <ul className="mt-10">
        {notes.map((n, i) => (
          <li key={n.slug} className="rule-dashed">
            <Link
              href={`/notes/${n.slug}`}
              className="ledger-row block py-8"
            >
              <p className="meta">
                FN-0{i + 1} · {n.kind} · {n.minutes} min read
              </p>
              <h2 className="mt-2 font-display text-[clamp(24px,3.4vw,30px)] font-medium">
                {n.title}
              </h2>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
