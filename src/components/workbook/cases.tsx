import {
  DiagramFrame,
  Proof,
  Prose,
  SectionHeading,
} from "@/components/workbook/WorkbookShell";
import {
  PipelineDiagram,
  SnowValidationFlow,
  TypeSpecimen,
  WardrobeDataFlow,
} from "@/components/workbook/diagrams";
import { DelegationMock, FinancialMock } from "@/components/workbook/SnowMockups";

/** TRI-001 — The Wardrobe Mixer */
export function WardrobeCase() {
  return (
    <>
      <SectionHeading n="01" title="Context" kicker="a taste product with no opinion" />
      <Prose>
        <p>
          The Wardrobe Mixer is a mix-and-match wardrobe app: pick pieces, get
          outfit combinations, keep the closet organized. It&apos;s live at{" "}
          <a
            href="https://man3ng.github.io/wardrobe/"
            target="_blank"
            rel="noreferrer"
            className="text-stamp underline underline-offset-4"
          >
            man3ng.github.io/wardrobe
          </a>
          . The architecture settled fast — the design system took six
          attempts, because a wardrobe app is a taste product and neutral
          defaults in a taste product read as a shrug.
        </p>
        <p>
          The real engineering problem hid underneath the styling: how do you
          restyle a working app six times without a single behavioral
          regression?
        </p>
      </Prose>

      <SectionHeading n="02" title="Build" kicker="zero dependencies, encrypted data" />
      <Prose>
        <p>
          Vanilla HTML, CSS, and JavaScript — no framework, no dependencies.
          Wardrobe data is AES-256-GCM passphrase-encrypted at build time; the
          repository ships only ciphertext, and the key is never stored
          anywhere. The page is CSP-locked and renders through partial
          refreshes, so the app never does a full page reload.
        </p>
      </Prose>
      <DiagramFrame fig="01" caption="DATA FLOW — PLAINTEXT NEVER LEAVES THE BUILD MACHINE">
        <WardrobeDataFlow />
      </DiagramFrame>
      <DiagramFrame fig="02" caption="DESIGN SPECIMEN — DEFAULTS, THEN COMMITMENT">
        <TypeSpecimen />
      </DiagramFrame>

      <SectionHeading n="03" title="Proof" kicker="the receipts" />
      <Proof
        items={[
          { label: "REBUILD ITERATIONS", value: "6", note: "v1 default → v6 committed" },
          { label: "FORMULA SCORES", value: "byte-identical", note: "through the v6 restyle" },
          { label: "MOBILE OVERFLOW", value: "0", note: "after the serif resize" },
        ]}
      />
      <Prose>
        <p>
          The restyle changed token definitions, not scattered values — so the
          scariest failure mode (a redesign quietly changing behavior) was
          covered by one check: the app&apos;s formula scores stayed
          byte-identical before and after. Same inputs, same outputs. Zero
          horizontal overflow on mobile after the new type landed.
        </p>
      </Prose>

      <SectionHeading n="04" title="Reflection" kicker="what six rebuilds taught" />
      <Prose>
        <p>
          I would rather have shipped version six first. Boring usually means
          default, and the honest fix for a design that reads like a template
          is commitment, not more polish. Tokens turned the redesign into a
          diff instead of a rewrite — and receipts (byte-identical checks)
          beat squinting at it.
        </p>
      </Prose>
    </>
  );
}

/** TRI-002 — DataHub pipeline */
export function DatahubCase() {
  return (
    <>
      <SectionHeading n="01" title="Context" kicker="the cluster was shipping vulnerable images" />
      <Prose>
        <p>
          UCSD&apos;s DataHub and the DSLMP machine-learning research cluster
          serve hundreds of courses and research groups. Images for courses
          and research environments were building up known vulnerabilities,
          and deployments were slow and manual enough that people worked
          around them.
        </p>
        <p>
          The fix was the same idea this whole site is about: put a
          validation gate at the source, before anything ships.
        </p>
      </Prose>

      <SectionHeading n="02" title="Build" kicker="a pipeline with a gate, not a suggestion" />
      <Prose>
        <p>
          I built the Bamboo CI pipeline from GitHub through Docker image
          builds into JFrog Artifactory, with vulnerability scanning wired in
          as a deploy gate — a failing image blocks the deploy instead of
          shipping and asking questions later. CI/CD automation carried
          builds through the whole path, and I migrated an API that improved
          how GPU and CPU resource data reached the people planning
          allocations.
        </p>
      </Prose>
      <DiagramFrame fig="01" caption="BAMBOO → JFROG PIPELINE, SCAN GATE BEFORE DEPLOY">
        <PipelineDiagram />
      </DiagramFrame>

      <SectionHeading n="03" title="Proof" kicker="measured, not vibes" />
      <Proof
        items={[
          { label: "IMAGE VULNS CUT", value: "50–60%", note: "scan gate at the registry" },
          { label: "DEPLOY TIME", value: "÷2", note: "CI/CD automation" },
          { label: "RESOURCE-DATA AVAILABILITY", value: "+20%", note: "API migration, GPU/CPU" },
        ]}
      />

      <SectionHeading n="04" title="Reflection" kicker="what I'd keep, what I'd change" />
      <Prose>
        <p>
          Blocking at the registry gate beat patching after the fact — safety
          and speed arrived together, which is the tell that the architecture
          was right. The part I&apos;d insist on keeping: the deployment
          documentation. A pipeline people can&apos;t read is a pipeline
          people route around.
        </p>
      </Prose>
    </>
  );
}

/** TRI-003 — ServiceNow records */
export function SnowCase() {
  return (
    <>
      <SectionHeading n="01" title="Context" kicker="bad submissions become official records" />
      <Prose>
        <p>
          At UCSD ITS I build ServiceNow catalog applications with campus
          stakeholders — they bring a messy real process, I map it into a
          working application. The trap in that work is a form that accepts
          anything: every sloppy submission becomes an official record
          somebody has to untangle later.
        </p>
        <p>
          So the forms I build validate at the source — server-side, every
          time.
        </p>
      </Prose>

      <SectionHeading n="02" title="Build" kicker="two forms, two gates" />
      <Prose>
        <p>
          The delegation form gives people self-service delegation of their
          work with two rules enforced on the server, where they can&apos;t
          be bypassed: a delegation window capped at three months, and
          self-delegation blocked outright.
        </p>
        <p>
          The financial form carries chart strings in a multi-row variable
          set — each row autofills its chart string and then validates
          against Oracle&apos;s API before the submit is allowed. An invalid
          chart string never becomes a financial record.
        </p>
      </Prose>
      <DiagramFrame fig="01" caption="VALIDATION FLOW — CLIENT AUTOFILL, SERVER RULES, ORACLE CHECK">
        <SnowValidationFlow />
      </DiagramFrame>
      <div className="mt-7 space-y-8">
        <p className="meta text-[10px] text-stamp">
          RECONSTRUCTED INTERFACES — NOT SCREENSHOTS
        </p>
        <DelegationMock />
        <FinancialMock />
      </div>

      <SectionHeading n="03" title="Proof" kicker="held at the gate" />
      <Proof
        items={[
          { label: "SELF-DELEGATION", value: "blocked", note: "server-side rule" },
          { label: "DELEGATION WINDOW", value: "≤ 3 mo", note: "enforced past the client" },
          { label: "CHART STRINGS", value: "Oracle-checked", note: "every row, before submit" },
        ]}
      />
      <Prose>
        <p>
          Around the forms: release coordination — requirements from
          stakeholders, work tracked through DEV and QA update sets, Jira
          handoffs with testers so QA delivery is verified, not assumed.
        </p>
      </Prose>

      <SectionHeading n="04" title="Reflection" kicker="client UX helps honest users" />
      <Prose>
        <p>
          Client-side polish helps honest users fill the form right;
          server-side validation stops everyone else. That division of labor
          is the whole pattern — and it generalizes past ServiceNow. The
          record is only ever as good as the gate in front of it.
        </p>
      </Prose>
    </>
  );
}
