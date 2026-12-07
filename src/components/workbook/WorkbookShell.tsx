import type { ReactNode } from "react";

/**
 * Workbook system — JMM-style case studies, engineering form.
 * Context → Build → Proof → Reflection, with a side rail of record metadata.
 */

export function EntryHeader({
  id,
  kind,
  year,
  status,
  title,
  dek,
}: {
  id: string;
  kind: string;
  year: string;
  status: string;
  title: string;
  dek: string;
}) {
  return (
    <header className="relative">
      <span
        aria-hidden="true"
        className="ghost-numeral hidden sm:block"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='200'%3E%3Ctext x='150' y='168' text-anchor='middle' font-family='Georgia, serif' font-size='150' letter-spacing='-4' fill='rgba(29,26,22,0.045)'%3E${id.replace("TRI-", "")}%3C/text%3E%3C/svg%3E")`,
        }}
      />
      <div className="relative">
      <div className="meta flex flex-wrap items-baseline gap-x-3 gap-y-1.5">
        <span>
          {id} · {kind}
        </span>
        <span>· {year}</span>
        {status === "VALIDATED" ? (
          <span className="stamp-chip">Validated</span>
        ) : (
          <span>STATUS: {status}</span>
        )}
      </div>
      <h1 className="display-wonk mt-5 font-display text-[clamp(32px,5.4vw,56px)] font-medium leading-[1.05] tracking-[-0.01em]">
        {title}
      </h1>
      <p className="meta mt-5 text-stamp">{dek}</p>
      </div>
    </header>
  );
}

export function SectionHeading({
  n,
  title,
  kicker,
}: {
  n: string;
  title: string;
  kicker?: string;
}) {
  return (
    <div className="rule-dashed pt-5 mt-12 sm:mt-16">
      <p className="meta">
        §{n}
        {kicker ? ` — ${kicker}` : ""}
      </p>
      <h2 className="mt-2 font-display text-[clamp(22px,3.4vw,30px)] font-medium">
        {title}
      </h2>
    </div>
  );
}

export function Prose({ children }: { children: ReactNode }) {
  return (
    <div className="mt-5 max-w-[68ch] space-y-4 text-[15px] leading-[1.7] text-ink/80">
      {children}
    </div>
  );
}

export function Proof({
  items,
}: {
  items: { label: string; value: string; note?: string }[];
}) {
  return (
    <div className="mt-6 grid gap-3 sm:grid-cols-3">
      {items.map((m) => (
        <div
          key={m.label}
          className="rounded-sm border border-line bg-raised px-5 py-5"
        >
          <p className="meta">{m.label}</p>
          <p className="mt-2 font-display text-[clamp(26px,3.4vw,34px)] font-medium leading-none">
            {m.value}
          </p>
          {m.note && <p className="meta mt-2 text-[10px]">{m.note}</p>}
        </div>
      ))}
    </div>
  );
}

export function DiagramFrame({
  fig,
  caption,
  children,
}: {
  fig: string;
  caption: string;
  children: ReactNode;
}) {
  return (
    <figure className="mt-7">
      <div
        className="overflow-x-auto rounded-sm border border-line bg-raised"
        tabIndex={0}
        role="region"
        aria-label={`FIG. ${fig} diagram`}
      >
        <div className="min-w-[560px] p-5 sm:p-6">
          <p className="meta text-[10px]">
            FIG. {fig} — {caption}
          </p>
          <p className="meta text-[9px] text-stamp sm:hidden">← scroll →</p>
          <div className="mt-4">{children}</div>
        </div>
      </div>
    </figure>
  );
}

export function SideRail({
  role,
  when,
  stack,
  links,
  note,
}: {
  role: string;
  when: string;
  stack: string;
  links: { label: string; href: string }[];
  note?: string;
}) {
  return (
    <aside className="min-w-0 border-t border-dashed border-line sm:border-t-0 sm:border-l sm:border-line sm:pl-8 sm:pt-2">
      <div className="sm:sticky sm:top-8">
        <p className="meta text-[10px]">Role</p>
        <p className="mt-1.5 text-[14px] leading-[1.55] text-ink/85 [text-wrap:balance]">{role}</p>
        <p className="meta mt-1 text-[10px]">{when}</p>

        <p className="meta mt-7 text-[10px]">Stack</p>
        <p className="mt-1.5 text-[14px] leading-[1.55] text-ink/85">{stack}</p>

        <p className="meta mt-7 text-[10px]">On the record</p>
        <ul className="mt-1.5 space-y-2">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="link-draw font-meta text-[11px] uppercase tracking-[0.1em] text-stamp"
              >
                {l.label} →
              </a>
            </li>
          ))}
        </ul>

        {note && (
          <p className="mt-7 text-[13px] leading-[1.6] text-ink/75">
            {note}
          </p>
        )}
      </div>
    </aside>
  );
}
