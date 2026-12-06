/**
 * Token-styled SVG diagrams + specimens for the workbooks.
 * Paper ground, ink lines, stamp-red gates. No external images.
 * Type sized for legibility: 17px base / 14px sub in a 780-unit viewBox.
 */

const INK = "#1D1A16";
const SOFT = "#5C5342";
const STAMP = "#B3202E";
const VALID = "#2F6B4F";
const RAISED = "#FAF6EC";
const MONO = "IBM Plex Mono, Menlo, monospace";

function Box({
  x,
  y,
  w,
  h,
  label,
  sub,
  accent = false,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sub?: string;
  accent?: boolean;
}) {
  const stroke = accent ? STAMP : INK;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="3"
        fill={accent ? "#fdf3f0" : RAISED}
        stroke={stroke}
        strokeWidth="1.5"
      />
      <text
        x={x + w / 2}
        y={sub ? y + h / 2 - 4 : y + h / 2 + 6}
        textAnchor="middle"
        fontFamily={MONO}
        fontSize="17"
        letterSpacing="0.4"
        fill={stroke}
      >
        {label}
      </text>
      {sub && (
        <text
          x={x + w / 2}
          y={y + h / 2 + 17}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="14"
          letterSpacing="0.2"
          fill={SOFT}
        >
          {sub}
        </text>
      )}
    </g>
  );
}

function Arrow({
  x1,
  y1,
  x2,
  y2,
  label,
  labelX,
  labelY,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  label?: string;
  labelX?: number;
  labelY?: number;
}) {
  return (
    <g>
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={INK}
        strokeWidth="1.5"
        markerEnd="url(#arrowhead)"
      />
      {label && labelX !== undefined && labelY !== undefined && (
        <text
          x={labelX}
          y={labelY}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="14"
          letterSpacing="0.2"
          fill={SOFT}
        >
          {label}
        </text>
      )}
    </g>
  );
}

function Defs() {
  return (
    <defs>
      <marker
        id="arrowhead"
        markerWidth="8"
        markerHeight="8"
        refX="7"
        refY="4"
        orient="auto"
      >
        <path d="M0,0 L8,4 L0,8 z" fill={INK} />
      </marker>
    </defs>
  );
}

/** TRI-002 — Bamboo → JFrog pipeline with the vulnerability scan gate */
export function PipelineDiagram() {
  return (
    <svg
      viewBox="0 0 780 246"
      width="100%"
      role="img"
      aria-label="Pipeline diagram: GitHub to Bamboo CI, Docker build, JFrog Artifactory, vulnerability scan gate, deploy to the DataHub and DSLMP cluster"
    >
      <Defs />
      <Box x={10} y={62} w={118} h={62} label="GITHUB" sub="source" />
      <Arrow x1={128} y1={93} x2={162} y2={93} />
      <Box x={162} y={62} w={118} h={62} label="BAMBOO" sub="build + test" />
      <Arrow x1={280} y1={93} x2={314} y2={93} />
      <Box x={314} y={62} w={118} h={62} label="DOCKER" sub="image build" />
      <Arrow x1={432} y1={93} x2={466} y2={93} />
      <Box x={466} y={62} w={128} h={62} label="JFROG" sub="artifactory" />
      <Arrow x1={594} y1={93} x2={630} y2={93} />
      <Box x={630} y={46} w={140} h={94} label="SCAN GATE" sub="vulnerability" accent />
      <Arrow x1={700} y1={140} x2={700} y2={166} label="pass" labelX={728} labelY={158} />
      <Box x={560} y={166} w={200} h={52} label="DEPLOY" sub="datahub / dslmp" />

      {/* blocked path — from the gate's left edge, clear of all boxes */}
      <line
        x1={630}
        y1={116}
        x2={578}
        y2={180}
        stroke={STAMP}
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      <text
        x={562}
        y={178}
        textAnchor="end"
        fontFamily={MONO}
        fontSize="14"
        letterSpacing="0.4"
        fill={STAMP}
      >
        BLOCKS VULNERABLE IMAGES
      </text>

      <text
        x={10}
        y={234}
        fontFamily={MONO}
        fontSize="14"
        letterSpacing="0.6"
        fill={VALID}
      >
        RESULT: 50–60% FEWER VULNERABLE IMAGES · DEPLOY TIME HALVED
      </text>
    </svg>
  );
}

/** TRI-003 — SNOW validation flow: client autofill → server rules → Oracle check */
export function SnowValidationFlow() {
  return (
    <svg
      viewBox="0 0 780 306"
      width="100%"
      role="img"
      aria-label="Validation flow: form submit, client script autofill, server-side rules, Oracle API check, then either a validated record or blocked at source"
    >
      <Defs />
      <Box x={10} y={26} w={152} h={62} label="FORM SUBMIT" sub="catalog item" />
      <Arrow x1={162} y1={57} x2={205} y2={57} />
      <Box x={205} y={26} w={172} h={62} label="CLIENT SCRIPT" sub="chart autofill" />
      <Arrow x1={377} y1={57} x2={420} y2={57} />
      <Box x={420} y={26} w={216} h={62} label="SERVER RULES" sub="3-month · no self-deleg." />
      <Arrow x1={636} y1={57} x2={660} y2={57} />
      <Box x={660} y={26} w={110} h={62} label="ORACLE" sub="chart check" />

      {/* junction below Oracle: valid continues down, invalid branches left */}
      <line x1={715} y1={88} x2={715} y2={110} stroke={INK} strokeWidth="1.5" />
      <Arrow x1={715} y1={110} x2={715} y2={158} />
      <path
        d="M 715 110 L 420 110 L 420 132"
        fill="none"
        stroke={STAMP}
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      <Arrow x1={420} y1={132} x2={420} y2={158} />

      <Box x={597} y={158} w={173} h={56} label="RECORD CREATED" sub="official, validated" />
      <text
        x={683}
        y={244}
        textAnchor="middle"
        fontFamily={MONO}
        fontSize="15"
        letterSpacing="1"
        fill={VALID}
      >
        ✓ VALIDATED
      </text>

      <Box x={310} y={158} w={220} h={56} label="SUBMISSION BLOCKED" sub="at the source" accent />
      <text
        x={420}
        y={244}
        textAnchor="middle"
        fontFamily={MONO}
        fontSize="15"
        letterSpacing="1"
        fill={STAMP}
      >
        ✗ NO BAD RECORD
      </text>

      <text
        x={10}
        y={288}
        fontFamily={MONO}
        fontSize="14"
        letterSpacing="0.6"
        fill={SOFT}
      >
        CLIENT UX HELPS HONEST USERS · SERVER-SIDE RULES STOP EVERYONE ELSE
      </text>
    </svg>
  );
}

/** TRI-001 — wardrobe data flow: passphrase → AES-256-GCM at build → decrypt at runtime */
export function WardrobeDataFlow() {
  return (
    <svg
      viewBox="0 0 780 178"
      width="100%"
      role="img"
      aria-label="Data flow: passphrase encrypts the wardrobe data with AES-256-GCM at build time, ciphertext ships in the repo, the client decrypts at runtime and renders with partial refresh"
    >
      <Defs />
      <Box x={10} y={56} w={140} h={62} label="PASSPHRASE" sub="never stored" />
      <Arrow x1={150} y1={87} x2={195} y2={87} label="encrypt" labelX={172} labelY={48} />
      <Box x={195} y={56} w={180} h={62} label="AES-256-GCM" sub="at build time" accent />
      <Arrow x1={375} y1={87} x2={420} y2={87} />
      <Box x={420} y={56} w={170} h={62} label="CIPHERTEXT" sub="in the repo" />
      <Arrow x1={590} y1={87} x2={635} y2={87} label="decrypt" labelX={612} labelY={48} />
      <Box x={635} y={56} w={135} h={62} label="CLIENT" sub="runtime only" />
      <text
        x={10}
        y={164}
        fontFamily={MONO}
        fontSize="14"
        letterSpacing="0.6"
        fill={SOFT}
      >
        RENDERS ARE PARTIAL-REFRESH — NO FULL PAGE RELOADS · CSP-LOCKED
      </text>
    </svg>
  );
}

/** TRI-001 — before/after design-system specimen, rendered in CSS (not screenshots) */
export function TypeSpecimen() {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <div className="flex flex-col rounded-sm border border-line bg-white p-5">
        <p className="font-meta text-[9px] uppercase tracking-[0.14em] text-neutral-500">
          v1–v5 — neutral defaults
        </p>
        <p className="mt-3 font-sans text-[19px] font-semibold text-neutral-800">
          Today&apos;s outfit
        </p>
        <p className="mt-1.5 font-sans text-[12.5px] text-neutral-500">
          Works fine. Looks like a template. A taste product with no opinion.
        </p>
        <span className="mt-auto pt-4">
          <span className="inline-block rounded bg-neutral-200 px-2.5 py-1 font-sans text-[10px] uppercase tracking-wider text-neutral-600">
            Generate
          </span>
        </span>
      </div>
      <div className="flex flex-col rounded-sm border border-line bg-raised p-5">
        <p className="font-meta text-[9px] uppercase tracking-[0.14em] text-soft">
          v6 — committed
        </p>
        <p className="mt-3 font-display text-[19px] font-medium text-ink">
          Today&apos;s outfit
        </p>
        <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink/70">
          Warm paper, serif display, camel accents. Printed, not rendered.
        </p>
        <span className="mt-auto pt-4">
          <span className="inline-block rounded-sm border border-[#b58a5a] px-2.5 py-1 font-meta text-[10px] uppercase tracking-[0.12em] text-[#8a6238]">
            Generate
          </span>
        </span>
      </div>
    </div>
  );
}
