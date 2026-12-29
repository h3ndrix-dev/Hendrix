import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { requireGardenUser } from "@/lib/garden-auth";
import GardenEntryForm from "../garden-entry-form";
import styles from "../editor.module.css";

async function NewGardenEntryContent() {
  await connection();
  await requireGardenUser();

  return (
    <section className={styles.formPage} aria-labelledby="new-entry-title">
      <div className={styles.formHeading}>
        <Link className={styles.publicLink} href="/garden/editor">← Back to entries</Link>
        <p className="eyebrow">A NEW IDEA</p>
        <h1 id="new-entry-title">Plant a thought.</h1>
      </div>
      <GardenEntryForm />
    </section>
  );
}

function NewEntryLoading() {
  return (
    <div className={styles.emptyState} role="status">
      <p className="eyebrow">PREPARING A NEW PAGE</p>
      <p>Opening the editor…</p>
    </div>
  );
}

export default function NewGardenEntryPage() {
  return (
    <Suspense fallback={<NewEntryLoading />}>
      <NewGardenEntryContent />
    </Suspense>
  );
}
