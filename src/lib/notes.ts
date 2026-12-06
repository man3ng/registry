import { readdirSync, readFileSync } from "fs";
import path from "path";
import { marked } from "marked";

/**
 * Field Notes — markdown entries in src/content/notes, parsed at build time.
 * Drafts are fact-gated (DESIGN_SPEC §13) and reviewed by Tri before ship.
 */

export type NoteKind = "BUILD LOG" | "FIELD NOTE";

export type NoteEntry = {
  slug: string;
  title: string;
  kind: NoteKind;
  html: string;
  words: number;
};

const NOTES_DIR = path.join(process.cwd(), "src/content/notes");

const KINDS: Record<string, NoteKind> = {
  "rebuilding-a-design-system-six-times": "BUILD LOG",
  "speccing-this-site": "BUILD LOG",
  "the-replica-kit-qc-hobby": "FIELD NOTE",
};

export function getNotes(): NoteEntry[] {
  const files = readdirSync(NOTES_DIR)
    .filter((f) => f.endsWith(".md"))
    .sort();
  return files.map((f) => {
    const slug = f.replace(/\.md$/, "");
    const raw = readFileSync(path.join(NOTES_DIR, f), "utf8");
    const titleMatch = raw.match(/^# (.+)$/m);
    const title = titleMatch ? titleMatch[1] : slug;
    const body = raw.replace(/^# .+\n/, "");
    const html = marked.parse(body, { async: false }) as string;
    const words = raw.split(/\s+/).filter(Boolean).length;
    return {
      slug,
      title,
      kind: KINDS[slug] ?? "FIELD NOTE",
      html,
      words,
    };
  });
}

export function getNote(slug: string): NoteEntry | undefined {
  return getNotes().find((n) => n.slug === slug);
}
