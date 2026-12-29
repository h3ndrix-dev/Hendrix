import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { requireGardenUser } from "@/lib/garden-auth";
import { formatGardenDate, getOwnerGardenEntry } from "@/lib/garden-data";
import GardenEntryForm from "../garden-entry-form";
import DeleteEntryButton from "../delete-entry-button";
import styles from "../editor.module.css";

type EditPageProps = {
  params: Promise<{ id: string }>;
};

async function EditGardenEntry({ params }: EditPageProps) {
  await connection();
  const { id } = await params;
  const user = await requireGardenUser();
  const result = await getOwnerGardenEntry(id, user.id);

  if (!result.ok) {
    return (
      <section className={styles.formPage} role="alert">
        <p className="eyebrow">ENTRY UNAVAILABLE</p>
        <h1>Couldn’t load this entry.</h1>
        <p className={styles.pageIntro}>Refresh the page to try again.</p>
      </section>
    );
  }

  if (!result.data) notFound();
  const entry = result.data;

  return (
    <section className={styles.formPage} aria-labelledby="edit-entry-title">
      <div className={styles.formHeading}>
        <Link className={styles.publicLink} href="/garden/editor">← Back to entries</Link>
        <p className="eyebrow">
          {entry.status === "published" ? "PUBLISHED ENTRY" : "DRAFT"}
          {" · Updated " + formatGardenDate(entry.updated_at)}
        </p>
        <h1 id="edit-entry-title">{entry.title || "Untitled entry"}</h1>
      </div>
      <GardenEntryForm entry={entry} />
      <div className={styles.formActions}>
        <DeleteEntryButton entryId={entry.id} />
      </div>
    </section>
  );
}

function EditLoading() {
  return (
    <div className={styles.emptyState} role="status">
      <p className="eyebrow">OPENING ENTRY</p>
      <p>Loading your writing…</p>
    </div>
  );
}

export default function EditGardenEntryPage(props: EditPageProps) {
  return (
    <Suspense fallback={<EditLoading />}>
      <EditGardenEntry params={props.params} />
    </Suspense>
  );
}
