import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { createPageMetadata } from "@/lib/page-metadata";
import {
  formatGardenDate,
  getPublishedGardenEntries,
} from "@/lib/garden-data";
import styles from "./garden.module.css";

export const metadata = createPageMetadata(
  "Garden — HENDRIX",
  "Short thoughts, ideas, observations, and technical discoveries from Testimony Moronkola.",
);

async function GardenEntries() {
  await connection();
  const result = await getPublishedGardenEntries();

  if (!result.ok) {
    return (
      <div className={styles.emptyState} role="alert">
        <p className="eyebrow">GARDEN UNAVAILABLE</p>
        <p>These notes could not be loaded just now. Please try again in a little while.</p>
      </div>
    );
  }

  if (result.data.length === 0) {
    return (
      <div className={styles.emptyState}>
        <p className="eyebrow">NOTHING PLANTED YET</p>
        <p>
          There are no notes to share yet. This space will grow as ideas become
          ready to put into words.
        </p>
      </div>
    );
  }

  return (
    <ol className={styles.noteList}>
      {result.data.map((entry) => (
        <li className={styles.note} key={entry.slug}>
          <article>
            {entry.published_at && (
              <time className={styles.noteDate} dateTime={entry.published_at}>
                {formatGardenDate(entry.published_at)}
              </time>
            )}
            <h3>
              <Link href={"/garden/" + entry.slug}>{entry.title}</Link>
            </h3>
            <p>{entry.summary}</p>
            {entry.tags && entry.tags.length > 0 && (
              <ul className={styles.tags} aria-label={"Tags for " + entry.title}>
                {entry.tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
            )}
          </article>
        </li>
      ))}
    </ol>
  );
}

function GardenLoadingState() {
  return (
    <div className={styles.emptyState} role="status">
      <p className="eyebrow">GATHERING NOTES</p>
      <p>Loading published ideas…</p>
    </div>
  );
}

export default function GardenPage() {
  return (
    <div className={"container " + styles.gardenPage}>
      <header className={styles.pageHeader}>
        <div className={styles.headerTopline}>
          <p className="eyebrow">HENDRIX / GARDEN</p>
          <Link className={styles.ownerLink} href="/garden/sign-in">
            Owner sign in
          </Link>
        </div>
        <h1>Ideas in progress.</h1>
        <p className={styles.pageIntro}>
          A quiet corner for short thoughts, loose ideas, and work that’s still taking shape.
        </p>
      </header>

      <section className={styles.gardenSection} aria-labelledby="garden-notes-title">
        <div className={styles.sectionHeading}>
          <p className="eyebrow">THE GARDEN</p>
          <h2 id="garden-notes-title">Small things, still growing.</h2>
        </div>
        <Suspense fallback={<GardenLoadingState />}>
          <GardenEntries />
        </Suspense>
      </section>
    </div>
  );
}
