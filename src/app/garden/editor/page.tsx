import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { requireGardenUser } from "@/lib/garden-auth";
import { formatGardenDate, getOwnerGardenEntries } from "@/lib/garden-data";
import styles from "./editor.module.css";

type GardenEditorPageProps = {
  searchParams: Promise<{ notice?: string }>;
};

async function GardenDashboard({ searchParams }: GardenEditorPageProps) {
  await connection();
  const user = await requireGardenUser();
  const [result, params] = await Promise.all([
    getOwnerGardenEntries(user.id),
    searchParams,
  ]);

  return (
    <section>
      <header className={styles.pageHeader}>
        <div>
          <p className="eyebrow">YOUR NOTES, IDEAS, AND DISCOVERIES</p>
          <h1>Your Garden.</h1>
          <p className={styles.pageIntro}>
            Keep a thought private while it grows, then share it when it’s ready.
          </p>
        </div>
        <Link className={styles.primaryLink} href="/garden/editor/new">
          Write a new entry <span aria-hidden="true">↗</span>
        </Link>
      </header>

      {params.notice === "deleted" && (
        <p className={styles.notice} role="status">Entry deleted.</p>
      )}
      {params.notice === "delete-failed" && (
        <p className={styles.notice} role="alert">The entry could not be deleted. Please try again.</p>
      )}

      <section className={styles.dashboardSection} aria-labelledby="entry-list-title">
        <div className={styles.sectionHeading}>
          <p className="eyebrow">THE NOTEBOOK</p>
          <h2 id="entry-list-title">Entries</h2>
        </div>

        {!result.ok ? (
          <div className={styles.emptyState} role="alert">
            <p className="eyebrow">ENTRIES UNAVAILABLE</p>
            <p>Your entries could not be loaded. Refresh the page to try again.</p>
          </div>
        ) : result.data.length === 0 ? (
          <div className={styles.emptyState}>
            <p className="eyebrow">A CLEAR PAGE</p>
            <p>You haven’t written an entry yet. Start with one thought worth keeping.</p>
          </div>
        ) : (
          <ul className={styles.entryList}>
            {result.data.map((entry) => (
              <li className={styles.entryRow} key={entry.id}>
                <article>
                  <div className={styles.entryMeta}>
                    <span className={entry.status === "published" ? styles.publishedStatus : styles.draftStatus}>
                      {entry.status}
                    </span>
                    <span>Updated {formatGardenDate(entry.updated_at)}</span>
                  </div>
                  <h3>
                    <Link href={"/garden/editor/" + entry.id}>{entry.title || "Untitled entry"}</Link>
                  </h3>
                  <p>{entry.summary || "No summary yet."}</p>
                  {entry.tags && entry.tags.length > 0 && (
                    <ul className={styles.tags} aria-label={"Tags for " + entry.title}>
                      {entry.tags.map((tag) => <li key={tag}>{tag}</li>)}
                    </ul>
                  )}
                </article>
                {entry.status === "published" && (
                  <Link className={styles.publicLink} href={"/garden/" + entry.slug}>
                    View public entry <span aria-hidden="true">↗</span>
                  </Link>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>
    </section>
  );
}

function DashboardLoading() {
  return (
    <div className={styles.emptyState} role="status">
      <p className="eyebrow">LOADING NOTEBOOK</p>
      <p>Gathering your entries…</p>
    </div>
  );
}

export default function GardenEditorPage(props: GardenEditorPageProps) {
  return (
    <Suspense fallback={<DashboardLoading />}>
      <GardenDashboard searchParams={props.searchParams} />
    </Suspense>
  );
}
