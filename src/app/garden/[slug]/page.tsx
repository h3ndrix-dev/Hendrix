import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import { createPageMetadata } from "@/lib/page-metadata";
import {
  formatGardenDate,
  getPublishedGardenEntry,
} from "@/lib/garden-data";
import styles from "./entry.module.css";

type GardenEntryPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: GardenEntryPageProps): Promise<Metadata> {
  const { slug } = await params;
  await connection();
  const result = await getPublishedGardenEntry(slug);

  if (!result.ok || !result.data) {
    return createPageMetadata(
      "Garden entry — HENDRIX",
      "A short thought or idea from the HENDRIX Garden.",
    );
  }

  return createPageMetadata(
    result.data.title + " — Garden — HENDRIX",
    result.data.summary,
  );
}

async function GardenEntryContent({ params }: GardenEntryPageProps) {
  await connection();
  const { slug } = await params;
  const result = await getPublishedGardenEntry(slug);

  if (!result.ok) {
    return (
      <div className={"container " + styles.entryPage}>
        <div className={styles.errorState} role="alert">
          <p className="eyebrow">GARDEN UNAVAILABLE</p>
          <h1>This note could not be loaded.</h1>
          <p>Please try again in a little while.</p>
          <Link href="/garden">Back to the Garden</Link>
        </div>
      </div>
    );
  }

  if (!result.data) notFound();
  const entry = result.data;

  return (
    <div className={"container " + styles.entryPage}>
      <article>
        <header className={styles.entryHeader}>
          <Link className={styles.backLink} href="/garden">
            ← All Garden notes
          </Link>
          <p className="eyebrow">HENDRIX / GARDEN</p>
          {entry.published_at && (
            <time className={styles.entryDate} dateTime={entry.published_at}>
              {formatGardenDate(entry.published_at)}
            </time>
          )}
          <h1>{entry.title}</h1>
          <p className={styles.summary}>{entry.summary}</p>
          {entry.tags && entry.tags.length > 0 && (
            <ul className={styles.tags} aria-label={"Tags for " + entry.title}>
              {entry.tags.map((tag) => <li key={tag}>{tag}</li>)}
            </ul>
          )}
        </header>
        <div className={styles.articleBody}>
          <ReactMarkdown>{entry.content}</ReactMarkdown>
        </div>
      </article>
    </div>
  );
}

function EntryLoading() {
  return (
    <div className={"container " + styles.entryPage}>
      <p className="eyebrow" role="status">Opening Garden note…</p>
    </div>
  );
}

export default function GardenEntryPage(props: GardenEntryPageProps) {
  return (
    <Suspense fallback={<EntryLoading />}>
      <GardenEntryContent params={props.params} />
    </Suspense>
  );
}
