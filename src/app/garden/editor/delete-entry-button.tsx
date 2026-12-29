"use client";

import { deleteGardenEntry } from "./actions";
import styles from "./editor.module.css";

export default function DeleteEntryButton({ entryId }: { entryId: string }) {
  return (
    <form action={deleteGardenEntry}>
      <input type="hidden" name="entryId" value={entryId} />
      <button
        className={styles.dangerButton}
        type="submit"
        onClick={(event) => {
          if (!window.confirm("Delete this Garden entry? This cannot be undone.")) {
            event.preventDefault();
          }
        }}
      >
        Delete entry
      </button>
    </form>
  );
}
