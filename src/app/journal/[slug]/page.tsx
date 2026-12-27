import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { createPageMetadata } from "@/lib/page-metadata";
import { journalEntries } from "@/content/journal";
import styles from "./entry.module.css";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const entry = journalEntries.find((item) => item.slug === slug);

  if (!entry) {
    return createPageMetadata(
      "Journal entry — HENDRIX",
      "An article or note from the HENDRIX journal.",
    );
  }

  return createPageMetadata(`${entry.title} — HENDRIX`, entry.summary);
}

export default function JournalEntryPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<p className={`container ${styles.loading}`}>Opening journal entry…</p>}>
      <JournalEntryContent params={params} />
    </Suspense>
  );
}

async function JournalEntryContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = journalEntries.find((item) => item.slug === slug);

  if (!entry) notFound();

  return (
    <div className={`container ${styles.entryPage}`}>
      <article>
        <header className={styles.entryHeader}>
          <Link className={styles.backLink} href="/journal">← All journal entries</Link>
          <div className={styles.entryMeta}>
            {entry.publishedAt && <time dateTime={entry.publishedAt}>{entry.publishedAt}</time>}
            {entry.tags?.map((tag) => <span key={tag}>{tag}</span>)}
          </div>
          <h1>{entry.title}</h1>
          <p className={styles.summary}>{entry.summary}</p>
        </header>
        <div className={styles.articleBody}>
          {entry.body.map((paragraph, index) => <p key={`${entry.slug}-${index}`}>{paragraph}</p>)}
        </div>
      </article>
    </div>
  );
}
