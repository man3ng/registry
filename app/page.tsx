import Link from "next/link";
import { archiveEntries, workbooks } from "@/lib/records";
import { getNotes } from "@/lib/notes";
import { resume } from "@/lib/assets";
import LedgerHeader from "@/components/hero/LedgerHeader";
import ValidatedStamp from "@/components/hero/ValidatedStamp";
import ProofStrip from "@/components/hero/ProofStrip";
import { RowStamp } from "@/components/VisitStamp";
import buildStamp from "@/generated/buildStamp.json";

const STATEMENT = "Bad data doesn’t get past me.";

export default function Home() {
  return (
    <>
      <main id="main" className="flex-1">
      {/* HERO — the ledger processes a new entry: TRI-000, the visitor */}
      <section className="mx-auto w-full max-w-[900px] px-6 pb-10 sm:pb-14 pt-[11vh] sm:pt-[13vh]">
        <LedgerHeader />
        <div className="relative">
          <h1
            aria-label={STATEMENT}
            className="display-wonk mt-7 font-display text-[clamp(40px,7vw,72px)] font-medium leading-[1.14] sm:leading-[1.06] tracking-[-0.02em]"
          >
            {STATEMENT.split(" ").map((w, i) => (
              <span key={i}>
                <span aria-hidden="true" className="word-mask">
                  <span
                    className="word-rise"
                    style={{ animationDelay: `${(0.18 + i * 0.05).toFixed(2)}s` }}
                  >
                    {w}
                  </span>
                </span>{" "}
              </span>
            ))}
          </h1>
          {/* the stamp lands ON the record — overlapping the hed's tail like a
              real rubber stamp; in flow on mobile */}
          <div className="mt-6 sm:absolute sm:right-[1%] sm:top-[68%] sm:mt-0">
            <ValidatedStamp />
          </div>
        </div>
        <p className="mt-6 font-display text-[16px] italic text-ink">
          By Tri Nguyen
        </p>
        <p className="meta mt-2.5">San Diego</p>
        <p className="mt-4 max-w-[60ch] text-[17px] leading-[1.6] text-ink/85 [text-wrap:balance]">
          ServiceNow developer at UCSD ITS ·{" "}
          <span className="whitespace-nowrap">
            before that, DevOps on the DataHub ML cluster
          </span>
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <a
            href="#records"
            className="flex h-11 w-full items-center justify-center rounded-full border border-ink px-5 font-meta text-[11px] uppercase tracking-[0.12em] transition-colors hover:bg-raised sm:w-auto"
          >
            View the records
          </a>
          <a
            href={resume}
            target="_blank"
            rel="noreferrer"
            className="flex h-11 w-full items-center justify-center rounded-full bg-ink px-5 font-meta text-[11px] uppercase tracking-[0.12em] text-paper transition-colors hover:bg-ink/85 sm:w-auto"
          >
            Resume (PDF)
          </a>
        </div>
      </section>

      {/* PROOF STRIP — the numbers, on the record */}
      <ProofStrip />

      {/* SERVICE RECORDS — the workbooks */}
      <section id="records" className="scroll-mt-6 reveal">
        <div className="mx-auto w-full max-w-[900px] px-6 py-16">
          <div className="rule" />
          <p className="meta mt-6 px-3 sm:px-5">Service records — selected work</p>
          <ul className="mt-6">
            {workbooks.map((w) => (
              <li key={w.id} className="rule-dashed">
                <Link href={w.href} className="ledger-row group relative block px-3 py-6 sm:px-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="meta">
                      {w.id} · {w.kind}
                      <RowStamp slug={w.href.replace("/work/", "")} />
                    </span>
                    <span className="relative">
                      <span className="meta transition-opacity duration-200 group-hover:opacity-0">
                        {w.year}
                      </span>
                      <span className="pointer-events-none absolute right-0 top-0 whitespace-nowrap font-meta text-[11px] font-medium uppercase tracking-[0.12em] text-stamp opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                        Open file →
                      </span>
                    </span>
                  </div>
                  <h2 className="mt-2.5 font-display text-[clamp(22px,3.4vw,28px)] font-medium">
                    {w.title}
                  </h2>
                  <p className="meta mt-2.5 text-stamp">{w.dek}</p>
                  <p className="mt-3 max-w-[75ch] text-[14.5px] leading-[1.62] text-ink/80">
                    {w.summary}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ARCHIVE + FIELD NOTES PREVIEW */}
      <section className="reveal">
        <div className="mx-auto grid w-full max-w-[900px] gap-12 px-6 py-16 sm:grid-cols-2">
          <div className="rule sm:col-span-2" />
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
              className="link-draw mt-5 inline-block font-meta text-[11px] uppercase tracking-[0.12em] text-stamp"
            >
              Full registry →
            </Link>
          </div>
          <div>
            <p className="meta">Field notes</p>
            <ul className="mt-4">
              {getNotes().map((n) => (
                <li key={n.slug} className="rule-dashed">
                  <Link
                    href={`/notes/${n.slug}`}
                    className="ledger-row block px-3 py-3 font-display text-[17px]"
                  >
                    {n.title}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/notes"
              className="link-draw mt-5 inline-block font-meta text-[11px] uppercase tracking-[0.12em] text-stamp"
            >
              Read the notes →
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER — above the dock */}
      </main>
      <footer>
        <div className="mx-auto w-full max-w-[900px] px-6 py-8 pb-[calc(env(safe-area-inset-bottom)+96px)]">
          <div className="rule" />
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <p className="meta">© 2026 Tri Nguyen — The Registry</p>
            <p className="meta">San Diego, CA</p>
          </div>
          <p className="meta mt-3 text-ink/50">
            Filed {buildStamp.date} · build {buildStamp.sha} · gates at this
            build: Lighthouse 100s · axe 0 · type{" "}
            <span className="font-medium">qc</span> to re-stamp the record
          </p>
        </div>
      </footer>
    </>
  );
}
