import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { workbooks } from "@/lib/records";
import { EntryHeader, SideRail } from "@/components/workbook/WorkbookShell";
import { VisitMarker } from "@/components/VisitStamp";
import { DatahubCase, SnowCase, WardrobeCase } from "@/components/workbook/cases";

type Slug = (typeof workbooks)[number]["slug"];

const CASES: Record<Slug, React.ReactNode> = {
  "wardrobe-mixer": <WardrobeCase />,
  "datahub-devops": <DatahubCase />,
  "servicenow-records": <SnowCase />,
};

const RAILS: Record<Slug, { role: string; when: string; stack: string; note?: string }> = {
  "wardrobe-mixer": {
    role: "Design + engineering, solo",
    when: "2024 – 2026",
    stack: "Vanilla HTML/CSS/JS · AES‑256‑GCM · CSP",
  },
  "datahub-devops": {
    role: "Student DevOps Engineer, UCSD Academic Technology Services",
    when: "Jun 2024 – Jun 2025",
    stack: "Bamboo CI · JFrog Artifactory · Docker · Python",
  },
  "servicenow-records": {
    role: "ServiceNow Developer, UCSD ITS",
    when: "Jul 2026 – present",
    stack:
      "ServiceNow (catalog, client scripts, GlideRecord/GlideAjax) · Oracle REST APIs · Jira",
    note: "Interfaces on this page are reconstructed from the site's own components. No internal screenshots, no real data.",
  },
};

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

  const rail = RAILS[slug as Slug];

  return (
    <main
      id="main"
      className="mx-auto w-full max-w-[900px] px-6 pb-[calc(env(safe-area-inset-bottom)+110px)] pt-16"
    >
      <Link
        href="/#records"
        className="link-draw font-meta text-[11px] uppercase tracking-[0.12em] text-soft"
      >
        ← Service records
      </Link>
      <VisitMarker slug={slug} />

      <div className="mt-10">
        <EntryHeader
          id={entry.id}
          kind={entry.kind}
          year={entry.year}
          status={entry.status}
          title={entry.title}
          dek={entry.dek}
        />
      </div>

      <div className="mt-4 grid gap-2 sm:mt-8 sm:grid-cols-[1fr_260px] sm:gap-10">
        <article className="min-w-0">{CASES[slug]}</article>
        {rail && (
          <SideRail
            role={rail.role}
            when={rail.when}
            stack={rail.stack}
            note={rail.note}
            links={entry.links?.map((l) => ({ label: l.label, href: l.href })) ?? []}
          />
        )}
      </div>
    </main>
  );
}
