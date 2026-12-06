import Link from "next/link";
import { archiveEntries, proofMetrics, workbooks } from "@/lib/records";
import LedgerHeader from "@/components/hero/LedgerHeader";
import ValidatedStamp from "@/components/hero/ValidatedStamp";
import ContactButton from "@/components/hero/ContactButton";

export default function Home() {
  return (
    <main id="main" className="flex-1">
      {/* HERO — the ledger processes a new entry: TRI-000, the visitor */}
      <section className="mx-auto w-full max-w-[900px] px-6 pb-24 pt-[16vh] sm:pt-[20vh]">
        <LedgerHeader />
        <h1 className="display-wonk mt-7 font-display text-[clamp(40px,7vw,72px)] font-medium leading-[1.04] tracking-[-0.02em]">
          Tri Nguyen builds systems that stop bad data at the source.
        </h1>
        <div className="mt-6">
          <ValidatedStamp />
        </div>
        <p className="mt-8 max-w-[62ch] text-[15px] leading-[1.65] text-ink/80">
          ServiceNow developer at UCSD ITS · previously DevOps on the DataHub
          ML research cluster · San Diego
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#records"
            className="rounded-full border border-ink px-5 py-2.5 font-meta text-[11px] uppercase tracking-[0.12em] transition-colors hover:bg-raised"
          >
            View the records
          </a>
          <ContactButton />
        </div>
      </section>

      {/* PROOF STRIP — the numbers, on the record */}
      <section aria-label="Proof" className="rule">
        <div className="mx-auto grid w-full max-w-[900px] grid-cols-1 px-6 sm:grid-cols-3">
          {proofMetrics.map((m, i) => (
            <div
              key={m.label}
              className={[
                "py-7",
                i > 0 ? "sm:border-l sm:border-line sm:pl-7" : "sm:pr-7",
                i > 0 ? "border-t border-line sm:border-t-0" : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <p className="meta">{m.label}</p>
              <p className="mt-2 font-display text-[clamp(26px,4vw,36px)] font-medium">
                {m.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICE RECORDS — the workbooks */}
      <section id="records" className="rule scroll-mt-6">
        <div className="mx-auto w-full max-w-[900px] px-6 py-16">
          <p className="meta">Service records — selected work</p>
          <ul className="mt-6">
            {workbooks.map((w) => (
              <li key={w.id} className="rule-dashed">
                <Link href={w.href} className="ledger-row block px-3 py-7 sm:px-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="meta">
                      {w.id} · {w.kind}
                    </span>
                    <span className="meta">{w.year}</span>
                  </div>
                  <h2 className="mt-2.5 font-display text-[clamp(22px,3.4vw,28px)] font-medium">
                    {w.title}
                  </h2>
                  <p className="meta mt-2.5 text-stamp">{w.dek}</p>
                  <p className="mt-3 max-w-[68ch] text-[14.5px] leading-[1.62] text-ink/75">
                    {w.summary}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ARCHIVE + FIELD NOTES PREVIEW */}
      <section className="rule">
        <div className="mx-auto grid w-full max-w-[900px] gap-12 px-6 py-16 sm:grid-cols-2">
          <div>
            <p className="meta">The archive</p>
            <ul className="mt-4">
              {archiveEntries.map((a) => (
                <li key={a.id} className="rule-dashed">
                  <a
                    href={a.href}
                    target="_blank"
                    rel="noreferrer"
                    className="ledger-row flex flex-wrap items-baseline justify-between gap-2 px-3 py-3"
                  >
                    <span className="font-display text-[17px]">{a.title}</span>
                    <span className="meta">
                      {a.id} · {a.year}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <Link
              href="/archive"
              className="mt-5 inline-block font-meta text-[11px] uppercase tracking-[0.12em] text-stamp underline underline-offset-4"
            >
              Full registry →
            </Link>
          </div>
          <div>
            <p className="meta">Field notes</p>
            <ul className="mt-4">
              {[
                "Rebuilding a design system six times",
                "Spec'ing this site",
                "The replica-kit quality-control hobby",
              ].map((t) => (
                <li key={t} className="rule-dashed">
                  <span className="ledger-row block px-3 py-3 font-display text-[17px]">
                    {t}
                  </span>
                </li>
              ))}
            </ul>
            <Link
              href="/notes"
              className="mt-5 inline-block font-meta text-[11px] uppercase tracking-[0.12em] text-stamp underline underline-offset-4"
            >
              Read the notes →
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER — above the dock */}
      <footer className="rule">
        <div className="mx-auto flex w-full max-w-[900px] flex-wrap items-center justify-between gap-3 px-6 py-8 pb-[calc(env(safe-area-inset-bottom)+96px)]">
          <p className="meta">© 2026 Tri Nguyen — The Registry</p>
          <p className="meta">San Diego, CA</p>
        </div>
      </footer>
    </main>
  );
}
