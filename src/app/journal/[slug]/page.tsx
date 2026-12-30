import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown, { type Components } from "react-markdown";
import { createPageMetadata } from "@/lib/page-metadata";
import {
  getJournalEntries,
  getJournalEntry,
} from "@/content/journal";
import styles from "./entry.module.css";

const markdownComponents: Components = {
  img: ({ src, alt, title }) => {
    if (typeof src !== "string" || src.trim().length === 0) {
      return null;
    }

    return (
      // eslint-disable-next-line @next/next/no-img-element -- Markdown images have unknown natural dimensions, so native img preserves aspect ratio without cropping.
      <img
        className={styles.articleImage}
        src={src}
        alt={alt ?? ""}
        title={title}
        loading="lazy"
        decoding="async"
      />
    );
  },
};

export function generateStaticParams() {
  return getJournalEntries().map((entry) => ({
    slug: entry.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = getJournalEntry(slug);

  if (!entry) {
    return createPageMetadata(
      "Journal entry — HENDRIX",
      "An article or note from the HENDRIX journal.",
    );
  }

  return createPageMetadata(`${entry.title} — HENDRIX`, entry.summary);
}

export default async function JournalEntryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getJournalEntry(slug);

  if (!entry) {
    notFound();
  }

  return (
    <div className={`container ${styles.entryPage}`}>
      <article>
        <header className={styles.entryHeader}>
          <Link className={styles.backLink} href="/journal">
            ← All journal entries
          </Link>

          <div className={styles.entryMeta}>
            {entry.publishedAt && (
              <time dateTime={entry.publishedAt}>{entry.publishedAt}</time>
            )}

            {entry.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>

          <h1>{entry.title}</h1>
          <p className={styles.summary}>{entry.summary}</p>
        </header>

        <div className={styles.articleBody}>
          <ReactMarkdown components={markdownComponents}>
            {entry.body}
          </ReactMarkdown>
        </div>
      </article>
    </div>
  );
}