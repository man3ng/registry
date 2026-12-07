/**
 * Public-asset path helper: bakes the deploy basePath at build time.
 * - Vercel (default): root, "" prefix.
 * - GitHub Pages export: NEXT_PUBLIC_BASE_PATH=/registry (set in the
 *   Pages workflow; falls back to reading EXPORT_MODE for local tests).
 */
const BASE =
  process.env.NEXT_PUBLIC_BASE_PATH ??
  (process.env.EXPORT_MODE === "1" ? "/registry" : "");

export const asset = (p: string) => `${BASE}${p}`;
export const headshot = asset("/headshot.svg");
export const resume = asset("/resume.pdf");
