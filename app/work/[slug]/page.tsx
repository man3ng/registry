import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { workbooks } from "@/lib/records";

export function generateStaticParams() {
  return workbooks.map((w) => ({ slug: w.slug }));
}

type WorkEntryProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({
  params,
}: WorkEntryProps): Promise<Metadata> {
  const { slug } = await params;
  const entry = workbooks.find((w) => w.slug === slug);
  if (!entry) return {};
  return {
    title: `${entry.title} — Tri Nguyen, The Registry`,
    description: entry.summary,
  };
}

export default async function WorkEntryPage({ params }: WorkEntryProps) {
  const { slug } = await params;
  const entry = workbooks.find((w) => w.slug === slug);
  if (!entry) notFound();

  return (
    <main
      id="main"
      className="mx-auto w-full max-w-[900px] px-6 pb-[calc(env(safe-area-inset-bottom)+110px)] pt-16"
    >
      <p className="meta">
        {entry.id} · {entry.kind} · {entry.year} · STATUS: {entry.status}
      </p>
      <h1 className="display-wonk mt-4 font-display text-[clamp(30px,5vw,48px)] font-medium leading-tight">
        {entry.title}
      </h1>
      <p className="meta mt-4 text-stamp">{entry.dek}</p>
      <p className="mt-6 max-w-[68ch] text-[15px] leading-[1.65] text-ink/80">
        {entry.summary}
      </p>

      {entry.links?.map((l) => (
        <a
          key={l.href}
          href={l.href}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-block font-meta text-[11px] uppercase tracking-[0.12em] text-stamp underline underline-offset-4"
        >
          {l.label} →
        </a>
      ))}

      <div className="rule-dashed mt-10 px-3 py-6 sm:px-5">
        <p className="meta">Workbook — context, build, proof, reflection</p>
        <p className="mt-3 max-w-[68ch] text-[14.5px] leading-[1.62] text-ink/70">
          The full workbook case study lands in Wave 2: the architecture
          diagram, metric stamps, and the honest what-I&apos;d-change. This
          page is the verified record entry.
        </p>
      </div>
    </main>
  );
}
