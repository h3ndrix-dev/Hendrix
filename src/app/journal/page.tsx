import Link from "next/link";
import { createPageMetadata } from "@/lib/page-metadata";
import { getJournalEntries } from "@/content/journal";
import styles from "./journal.module.css";

export const metadata = createPageMetadata(
  "Journal — HENDRIX",
  "Longer articles and notes by Testimony Moronkola.",
);

export default function JournalPage() {
  const journalEntries = getJournalEntries();

  return (
    <div className={`container ${styles.journalPage}`}>
      <header className={styles.pageHeader}>
        <p className="eyebrow">HENDRIX / JOURNAL</p>
        <h1>Notes for later.</h1>
        <p className={styles.pageIntro}>
          A place for longer writing, observations, and notes worth returning to.
        </p>
      </header>

      <section className={styles.archive} aria-labelledby="journal-archive-title">
        <div className={styles.archiveHeading}>
          <p className="eyebrow">THE ARCHIVE</p>
          <h2 id="journal-archive-title">Articles and notes.</h2>
        </div>

        {journalEntries.length === 0 ? (
          <div className={styles.emptyState}>
            <p className="eyebrow">NO ENTRIES YET</p>
            <p>
              There’s no published writing here yet. New notes will appear
              when they’re ready to share.
            </p>
          </div>
        ) : (
          <ol className={styles.entryList}>
            {journalEntries.map((entry) => (
              <li className={styles.entry} key={entry.slug}>
                <article>
                  <div className={styles.entryMeta}>
                    {entry.publishedAt && (
                      <time dateTime={entry.publishedAt}>
                        {entry.publishedAt}
                      </time>
                    )}

                    {entry.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  <h3>
                    <Link href={`/journal/${entry.slug}`}>
                      {entry.title}
                    </Link>
                  </h3>

                  <p>{entry.summary}</p>
                </article>
              </li>
            ))}
          </ol>
        )}
      </section>
    </div>
  );
}