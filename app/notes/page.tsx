import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Field Notes — Tri Nguyen, The Registry",
  description:
    "Build logs and field notes from the work: design-system rebuilds, spec'ing this site, replica-kit quality control.",
};

const LAUNCH_NOTES = [
  {
    title: "Rebuilding a design system six times",
    kind: "BUILD LOG",
    status: "IN DRAFTING — WAVE 2",
  },
  {
    title: "Spec'ing this site",
    kind: "BUILD LOG",
    status: "IN DRAFTING — WAVE 2",
  },
  {
    title: "The replica-kit quality-control hobby",
    kind: "FIELD NOTE",
    status: "IN DRAFTING — WAVE 2",
  },
];

export default function NotesPage() {
  return (
    <main
      id="main"
      className="mx-auto w-full max-w-[900px] px-6 pb-[calc(env(safe-area-inset-bottom)+110px)] pt-16"
    >
      <p className="meta">Field notes — the journal</p>
      <h1 className="mt-4 font-display text-[clamp(30px,5vw,44px)] font-medium leading-tight">
        Notes from the workbench.
      </h1>
      <p className="mt-4 max-w-[62ch] text-[15px] leading-[1.65] text-ink/80">
        How things were built, what broke, and what the hobby teaches about
        quality control. Three entries ship at launch; the fourth slot stays
        open until it&apos;s written.
      </p>
      <ul className="mt-10">
        {LAUNCH_NOTES.map((n) => (
          <li key={n.title} className="rule-dashed">
            <article className="ledger-row px-3 py-6 sm:px-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="meta">{n.kind}</span>
                <span className="meta text-stamp">{n.status}</span>
              </div>
              <h2 className="mt-2 font-display text-[clamp(20px,3vw,26px)] font-medium">
                {n.title}
              </h2>
            </article>
          </li>
        ))}
      </ul>
    </main>
  );
}
