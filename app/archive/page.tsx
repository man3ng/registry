import type { Metadata } from "next";
import { archiveEntries } from "@/lib/records";

export const metadata: Metadata = {
  title: "Archive — Tri Nguyen, The Registry",
  description:
    "The full registry: ShoeSherlock, balboa, ECOTIME Sheet Filler, HackTravels.",
};

export default function ArchivePage() {
  return (
    <main
      id="main"
      className="mx-auto w-full max-w-[900px] px-6 pb-[calc(env(safe-area-inset-bottom)+110px)] pt-16"
    >
      <p className="meta">The archive — full registry</p>
      <h1 className="mt-4 font-display text-[clamp(30px,5vw,44px)] font-medium leading-tight">
        Everything else on file.
      </h1>
      <p className="mt-4 max-w-[62ch] text-[15px] leading-[1.65] text-ink/80">
        Closed cases, term work, and live tools — kept on the record, indexed
        like the rest.
      </p>

      <div className="mt-10 overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-left">
          <thead>
            <tr className="border-t border-dashed border-line">
              <th className="meta py-3 pr-4 font-medium">ID</th>
              <th className="meta py-3 pr-4 font-medium">Year</th>
              <th className="meta py-3 pr-4 font-medium">Name</th>
              <th className="meta py-3 pr-4 font-medium">Note</th>
              <th className="meta py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {archiveEntries.map((a) => (
              <tr key={a.id} className="ledger-row align-baseline border-b border-line/60">
                <td className="whitespace-nowrap py-4 pr-4">
                  <span className="meta">{a.id}</span>
                </td>
                <td className="py-4 pr-4">
                  <span className="meta">{a.year}</span>
                </td>
                <td className="py-4 pr-4">
                  <a
                    href={a.href}
                    target="_blank"
                    rel="noreferrer"
                    className="font-display text-[17px] underline decoration-line underline-offset-4 hover:decoration-stamp"
                  >
                    {a.title}
                  </a>
                </td>
                <td className="py-4 pr-4">
                  <span className="meta">{a.dek}</span>
                </td>
                <td className="py-4">
                  <span className={'inline-block whitespace-nowrap rounded-[2px] border px-1.5 py-0.5 font-meta text-[10.5px] font-medium uppercase tracking-[0.12em] ' + (a.status === 'LIVE' ? 'border-validate/40 text-validate' : 'border-line text-soft')}>
                    {a.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
