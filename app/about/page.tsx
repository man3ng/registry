import type { Metadata } from "next";
import { contact } from "@/lib/records";
import { headshot, resume } from "@/lib/assets";

export const metadata: Metadata = {
  title: "About — Tri Nguyen, The Registrar",
  description:
    "Tri Nguyen: ServiceNow developer at UCSD ITS; before that, DevOps on the DataHub ML cluster. Service history and contact.",
};

const TIMELINE = [
  {
    year: "2026 – present",
    role: "ServiceNow Developer, UCSD ITS",
    note: "Enterprise catalog forms with server-side validation and Oracle API checks — bad data never becomes an official record. Release coordination across DEV, QA, and Jira.",
  },
  {
    year: "2024 – 2025",
    role: "Student DevOps Engineer, UCSD Academic Technology Services",
    note: "DataHub & DSLMP cluster: built the Bamboo-to-JFrog pipeline, cut image vulnerabilities 50–60%, halved deployment time.",
  },
  {
    year: "2024",
    role: "Project Analyst, Cordial & Triton Consulting Group",
    note: "Product analysis on the CORDIAL project — standardized Pendo event naming and raised tagging coverage by 60% on a five-person team.",
  },
  {
    year: "2023 – 2026",
    role: "Student IT Technician, UCSD ResNet Desk",
    note: "Supported 1,500+ users on Duo authentication, password resets, and network issues; resolved 1,200+ tickets; reviewed 100+ troubleshooting and enterprise-application documents.",
  },
  {
    year: "2027",
    role: "B.S. Computer Science, UC San Diego — expected June 2027",
    note: "Cybersecurity Certification, Cypress College, May 2023.",
  },
];

export default function AboutPage() {
  return (
    <main
      id="main"
      className="mx-auto w-full max-w-[900px] px-6 pb-[calc(env(safe-area-inset-bottom)+110px)] pt-16"
    >
      <p className="meta">The registrar — who keeps these records</p>
      <div className="mt-8 flex flex-col gap-10 sm:flex-row sm:items-start">
        {/* eslint-disable-next-line @next/next/no-img-element -- decorative placeholder card, swaps for a real photo later */}
        <img
          src={headshot}
          alt="Placeholder portrait: registry ID card for Tri Nguyen, photo pending"
          width={220}
          height={264}
          className="w-[220px] shrink-0 rounded-sm border border-line"
        />
        <div>
          <h1 className="display-wonk font-display text-[clamp(30px,5vw,44px)] font-medium leading-tight">
            Tri Nguyen
          </h1>
          <p className="mt-5 max-w-[62ch] text-[15px] leading-[1.65] text-ink/80">
            Final-year UCSD computer science student. I build the gates bad data
            doesn&apos;t get past — validated enterprise forms,
            vulnerability-scanning pipelines, and release processes that keep
            QA honest. I care about the 10%: the detail that makes a record
            trustworthy. Off the clock I run QC on{" "}
            <span className="redacted">replica jerseys</span>.
          </p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
            <a
              href={`mailto:${contact.email}`}
              className="font-meta text-[11px] uppercase tracking-[0.12em] text-soft underline underline-offset-4"
            >
              {contact.email}
            </a>
            <a
              href={contact.github}
              target="_blank"
              rel="noreferrer"
              className="font-meta text-[11px] uppercase tracking-[0.12em] text-soft underline underline-offset-4"
            >
              GitHub
            </a>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="font-meta text-[11px] uppercase tracking-[0.12em] text-soft underline underline-offset-4"
            >
              LinkedIn
            </a>
            <a
              href={resume}
              target="_blank"
              rel="noreferrer"
              className="font-meta text-[11px] uppercase tracking-[0.12em] text-soft underline underline-offset-4"
            >
              Resume (PDF)
            </a>
          </div>
        </div>
      </div>

      <section aria-label="Service history" className="mt-16">
        <h2 className="meta px-3 sm:px-5 font-medium">Service history</h2>
        <ol className="mt-6">
          {TIMELINE.map((t) => (
            <li key={t.role} className="rule-dashed">
              <div className="ledger-row px-3 py-5 sm:px-5">
                <p className="meta">{t.year}</p>
                <h3 className="mt-1.5 font-display text-[19px] font-medium">
                  {t.role}
                </h3>
                <p className="mt-2 max-w-[68ch] text-[14.5px] leading-[1.62] text-ink/75">
                  {t.note}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
