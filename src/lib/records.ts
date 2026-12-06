/**
 * Registry content — every string must trace to DESIGN_SPEC §13 (Content Manifest).
 * Wave 2 builds the full workbook pages on top of this module.
 */

export type RegistryEntry = {
  id: string; // "TRI-001"
  slug: string;
  title: string;
  kind: string; // "SERVICE RECORD" | "ARCHIVE"
  year: string;
  status: "VALIDATED" | "LIVE" | "TERM WORK" | "CLOSED";
  dek: string; // one-line mono-caps description
  summary: string;
  href: string;
  links?: { label: string; href: string }[];
};

export const workbooks: RegistryEntry[] = [
  {
    id: "TRI-001",
    slug: "wardrobe-mixer",
    title: "The Wardrobe Mixer",
    kind: "SERVICE RECORD",
    year: "2024 – 2026",
    status: "VALIDATED",
    dek: "ZERO-DEPENDENCY WARDROBE APP · PASSPHRASE-ENCRYPTED · SIX DESIGN ITERATIONS",
    summary:
      "A mix-and-match wardrobe app with AES-256-GCM passphrase-encrypted data, CSP lockdown, and partial-refresh renders — its warm-paper design system rebuilt six times.",
    href: "/work/wardrobe-mixer",
    links: [{ label: "Live site", href: "https://man3ng.github.io/wardrobe/" }],
  },
  {
    id: "TRI-002",
    slug: "datahub-devops",
    title: "DataHub Pipeline",
    kind: "SERVICE RECORD",
    year: "2024 – 2025",
    status: "VALIDATED",
    dek: "BAMBOO TO JFROG CI/CD · IMAGE VULNS CUT 50–60% · DEPLOYS HALVED",
    summary:
      "The Bamboo-to-JFrog Artifactory pipeline for UCSD's DataHub and ML research cluster: vulnerability scanning that cut image vulnerabilities 50–60%, CI/CD automation that halved deployment time, and an API migration that improved GPU/CPU resource-data availability by ~20%.",
    href: "/work/datahub-devops",
  },
  {
    id: "TRI-003",
    slug: "servicenow-records",
    title: "ServiceNow Records",
    kind: "SERVICE RECORD",
    year: "2026 – present",
    status: "VALIDATED",
    dek: "ENTERPRISE FORMS · SERVER-SIDE VALIDATION · ORACLE API CHECKS AT THE SOURCE",
    summary:
      "Enterprise catalog forms at UCSD ITS: a delegation form enforcing a three-month server-side limit and blocking self-delegation, and a financial form with chart-string autofill plus Oracle API validation in multi-row variable sets — bad data never becomes an official record.",
    href: "/work/servicenow-records",
  },
];

export const archiveEntries: RegistryEntry[] = [
  {
    id: "TRI-004",
    slug: "shoesherlock",
    title: "ShoeSherlock",
    kind: "ARCHIVE",
    year: "2023",
    status: "CLOSED",
    dek: "KERAS CNN · 80% ON 5,000 IMAGES · FLASK LIVE-CAM DEMO",
    summary: "",
    href: "https://github.com/man3ng/ShoesSherlock-ML-Project",
  },
  {
    id: "TRI-005",
    slug: "balboa",
    title: "balboa (CSE 167)",
    kind: "ARCHIVE",
    year: "2026",
    status: "TERM WORK",
    dek: "SLANG / SLANGPY GRAPHICS CODEBASE",
    summary: "",
    href: "https://github.com/man3ng/balboa_slang_public",
  },
  {
    id: "TRI-006",
    slug: "ecotime-sheet-filler",
    title: "ECOTIME Sheet Filler",
    kind: "ARCHIVE",
    year: "2025",
    status: "LIVE",
    dek: "JS USERSCRIPT FOR UCSD TIMESHEETS",
    summary: "",
    href: "https://github.com/man3ng/ECOTIME-Sheet-Filler",
  },
  {
    id: "TRI-007",
    slug: "hacktravels",
    title: "HackTravels",
    kind: "ARCHIVE",
    year: "2024",
    status: "CLOSED",
    dek: "TRIP-REVIEW WEB APP",
    summary: "",
    href: "https://github.com/man3ng/HackTravels",
  },
];

export const proofMetrics = [
  { label: "IMAGE VULNS CUT", value: "50–60%" },
  { label: "DEPLOY TIME", value: "Halved" },
  { label: "USERS SERVED", value: "1,500+" },
];

export const contact = {
  email: "tri.ucsd.work@gmail.com",
  github: "https://github.com/man3ng",
  linkedin: "https://www.linkedin.com/in/mtri-nguyen/",
};
