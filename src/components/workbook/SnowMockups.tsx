/**
 * Reconstructed ServiceNow interface mockups — built from the site's own
 * components. NOT screenshots: no internal UI, no real data (spec §7 guardrail).
 */

function Field({
  label,
  value,
  placeholder,
}: {
  label: string;
  value?: string;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="meta text-[10px]">{label}</span>
      <span
        className="mt-1.5 block rounded-sm border border-line bg-paper px-3 py-2 text-[13.5px] text-ink/85"
        style={{ minHeight: "1.7em" }}
      >
        {value || <span className="text-soft">{placeholder}</span>}
      </span>
    </label>
  );
}

export function DelegationMock() {
  return (
    <div className="rounded-sm border border-line bg-raised p-5 sm:p-6">
      <p className="mt-3 font-display text-[20px] font-medium">
        Delegation request
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <Field label="DELEGATE TO" placeholder="search user…" />
        <Field label="START DATE" placeholder="YYYY-MM-DD" />
        <Field label="END DATE" placeholder="YYYY-MM-DD" />
        <Field label="REASON" placeholder="brief justification" />
      </div>

      <div className="mt-5 space-y-2">
        <div className="flex items-center justify-between gap-3 rounded-sm border border-line bg-paper px-4 py-3">
          <span className="font-meta text-[10.5px] uppercase tracking-[0.08em] text-ink/80">
            RULE 01 — WINDOW CAPPED AT 3 MONTHS, ENFORCED SERVER-SIDE
          </span>
          <span className="font-meta text-[10px] uppercase tracking-[0.12em] text-validate">
            ✓ HELD
          </span>
        </div>
        <div className="flex items-center justify-between gap-3 rounded-sm border border-line bg-paper px-4 py-3">
          <span className="font-meta text-[10.5px] uppercase tracking-[0.08em] text-ink/80">
            RULE 02 — SELF-DELEGATION BLOCKED, ENFORCED SERVER-SIDE
          </span>
          <span className="font-meta text-[10px] uppercase tracking-[0.12em] text-validate">
            ✓ HELD
          </span>
        </div>
        <div className="flex items-center justify-between gap-3 rounded-sm border border-stamp/60 bg-paper px-4 py-3">
          <span className="font-meta text-[10.5px] uppercase tracking-[0.08em] text-ink/80">
            SELF-DELEGATION · 6-MONTH WINDOW
          </span>
          <span className="stamp-chip whitespace-nowrap">BLOCKED AT SOURCE</span>
        </div>
      </div>
    </div>
  );
}

export function FinancialMock() {
  const rows = [
    { idx: "1", fund: "4100", dept: "ITS", prog: "CS-402", status: "valid" },
    { idx: "2", fund: "4100", dept: "LIB", prog: "CS-118", status: "valid" },
    {
      idx: "3",
      fund: "4100",
      dept: "AST",
      prog: "99-XXX",
      status: "invalid",
    },
  ];
  return (
    <div className="rounded-sm border border-line bg-raised p-5 sm:p-6">
      <p className="mt-3 font-display text-[20px] font-medium">
        Financial details — chart strings
      </p>
      <p className="meta mt-1.5 text-[10px]">
        MULTI-ROW VARIABLE SET · ORACLE CHECKS EVERY ROW
      </p>
      <div
        className="mt-4 overflow-x-auto"
        tabIndex={0}
        role="region"
        aria-label="Chart string rows"
      >
        <table className="w-full min-w-[520px] border-collapse text-left">
          <thead>
            <tr className="border-b border-line">
              {["#", "FUND", "DEPT", "PROGRAM", "CHART STRING", "ORACLE"].map(
                (h) => (
                  <th
                    key={h}
                    className="meta pb-2 pr-3 text-[10px] font-medium"
                  >
                    {h}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.idx} className="border-b border-line/60">
                <td className="meta py-2.5 pr-3">{r.idx}</td>
                <td className="py-2.5 pr-3 align-baseline text-[13.5px]">{r.fund}</td>
                <td className="py-2.5 pr-3 align-baseline text-[13.5px]">{r.dept}</td>
                <td className="py-2.5 pr-3 align-baseline text-[13.5px]">
                  {r.status === "invalid" ? (
                    <span className="text-soft line-through">{r.prog}</span>
                  ) : (
                    r.prog
                  )}
                </td>
                <td className="py-2.5 pr-3 font-meta text-[12px] text-soft">
                  {r.status === "valid"
                    ? `${r.fund}-${r.dept}-${r.prog}`
                    : "— autofill withheld —"}
                </td>
                <td className="py-2.5 align-baseline">
                  {r.status === "valid" ? (
                    <span className="font-meta text-[10px] uppercase tracking-[0.12em] text-validate">
                      ✓ VALIDATED
                    </span>
                  ) : (
                    <span className="font-meta text-[10px] uppercase tracking-[0.12em] text-stamp">
                      ✗ REJECTED
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-[12.5px] leading-[1.6] text-soft">
        Row 3 shows the gate working: an invalid program code is rejected by
        Oracle, the chart string is never assembled, and the submission is
        blocked.
      </p>
    </div>
  );
}
