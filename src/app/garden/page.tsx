import { createPageMetadata } from "@/lib/page-metadata";
import { gardenNotes } from "@/content/garden";
import styles from "./garden.module.css";

export const metadata = createPageMetadata(
  "Garden — HENDRIX",
  "Short notes, ideas, and works in progress from Testimony Moronkola.",
);

export default function GardenPage() {
  return (
    <div className={`container ${styles.gardenPage}`}>
      <header className={styles.pageHeader}>
        <p className="eyebrow">HENDRIX / GARDEN</p>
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
        {gardenNotes.length === 0 ? (
          <div className={styles.emptyState}>
            <p className="eyebrow">NOTHING PLANTED YET</p>
            <p>There are no notes to share yet. This space will grow as ideas become ready to put into words.</p>
          </div>
        ) : (
          <ul className={styles.noteList}>
            {gardenNotes.map((note) => (
              <li className={styles.note} key={note.slug}>
                <article>
                  {note.addedAt && <time className={styles.noteDate} dateTime={note.addedAt}>{note.addedAt}</time>}
                  <h3>{note.title}</h3>
                  <p>{note.note}</p>
                  {note.tags && note.tags.length > 0 && (
                    <ul className={styles.tags} aria-label="Note tags">
                      {note.tags.map((tag) => <li key={tag}>{tag}</li>)}
                    </ul>
                  )}
                </article>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
