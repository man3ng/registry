import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getNote, getNotes } from "@/lib/notes";

export function generateStaticParams() {
  return getNotes().map((n) => ({ slug: n.slug }));
}

type NotePageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({
  params,
}: NotePageProps): Promise<Metadata> {
  const { slug } = await params;
  const note = getNote(slug);
  if (!note) return {};
  return {
    title: `${note.title} — Field Notes, Tri Nguyen`,
    description: `${note.kind.toLowerCase()} from The Registry.`,
  };
}

export default async function NotePage({ params }: NotePageProps) {
  const { slug } = await params;
  const note = getNote(slug);
  if (!note) notFound();

  const minutes = Math.max(1, Math.round(note.words / 220));

  return (
    <main
      id="main"
      className="mx-auto w-full max-w-[900px] px-6 pb-[calc(env(safe-area-inset-bottom)+110px)] pt-16"
    >
      <Link
        href="/notes"
        className="font-meta text-[11px] uppercase tracking-[0.12em] text-soft underline underline-offset-4"
      >
        ← All field notes
      </Link>
      <p className="meta mt-8">
        {note.kind} · {note.words} words · {minutes} min read
      </p>
      <h1 className="display-wonk mt-4 font-display text-[clamp(30px,5vw,48px)] font-medium leading-tight">
        {note.title}
      </h1>
      <article
        className="prose-note mt-10"
        dangerouslySetInnerHTML={{ __html: note.html }}
      />
    </main>
  );
}
