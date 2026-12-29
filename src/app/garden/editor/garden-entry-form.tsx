"use client";

import { useActionState, useState } from "react";
import ReactMarkdown from "react-markdown";
import type { GardenEntryRow } from "@/lib/supabase/database.types";
import { saveGardenEntry } from "./actions";
import styles from "./editor.module.css";

type GardenEntryFormProps = {
  entry?: GardenEntryRow;
};

const initialState = { error: null };

export default function GardenEntryForm({ entry }: GardenEntryFormProps) {
  const [state, formAction, pending] = useActionState(saveGardenEntry, initialState);
  const [content, setContent] = useState(entry?.content ?? "");
  const [showPreview, setShowPreview] = useState(false);

  return (
    <form action={formAction} className={styles.entryForm}>
      <input type="hidden" name="entryId" value={entry?.id ?? ""} />

      <div className={styles.field}>
        <label htmlFor="garden-title">Title</label>
        <input
          id="garden-title"
          name="title"
          type="text"
          defaultValue={entry?.title ?? ""}
          maxLength={140}
          autoComplete="off"
          required
        />
        <p className={styles.fieldHint}>A clear title helps each idea find its way back to you.</p>
      </div>

      <div className={styles.field}>
        <label htmlFor="garden-slug">Slug</label>
        <input
          id="garden-slug"
          name="slug"
          type="text"
          defaultValue={entry?.slug ?? ""}
          maxLength={120}
          autoComplete="off"
          spellCheck={false}
          aria-describedby="garden-slug-hint"
        />
        <p className={styles.fieldHint} id="garden-slug-hint">
          Use lowercase letters, numbers, and hyphens. Leave blank to make one from the title.
        </p>
      </div>

      <div className={styles.field}>
        <label htmlFor="garden-summary">Summary</label>
        <textarea
          id="garden-summary"
          name="summary"
          defaultValue={entry?.summary ?? ""}
          maxLength={320}
          rows={3}
          aria-describedby="garden-summary-hint"
        />
        <p className={styles.fieldHint} id="garden-summary-hint">
          A short introduction shown on the public Garden. Required to publish.
        </p>
      </div>

      <div className={styles.field}>
        <label htmlFor="garden-tags">Tags</label>
        <input
          id="garden-tags"
          name="tags"
          type="text"
          defaultValue={entry?.tags?.join(", ") ?? ""}
          autoComplete="off"
          aria-describedby="garden-tags-hint"
        />
        <p className={styles.fieldHint} id="garden-tags-hint">
          Separate up to 12 tags with commas.
        </p>
      </div>

      <section className={styles.contentSection} aria-labelledby="garden-content-label">
        <div>
          <p className={styles.contentLabel} id="garden-content-label">Markdown content</p>
          <p className={styles.contentHint} id="garden-content-hint">
            Markdown is supported. Raw HTML is not rendered.
          </p>
        </div>
        <div className={styles.editorTabs} aria-label="Markdown editor view">
          <button
            className={styles.tabButton}
            type="button"
            aria-pressed={!showPreview}
            aria-controls="garden-markdown-editor"
            onClick={() => setShowPreview(false)}
          >
            Write
          </button>
          <button
            className={styles.tabButton}
            type="button"
            aria-pressed={showPreview}
            aria-controls="garden-markdown-preview"
            onClick={() => setShowPreview(true)}
          >
            Preview
          </button>
        </div>
        <textarea
          className={styles.markdownTextarea}
          id="garden-markdown-editor"
          name="content"
          value={content}
          onChange={(event) => setContent(event.target.value)}
          maxLength={40000}
          aria-labelledby="garden-content-label"
          aria-describedby="garden-content-hint"
          hidden={showPreview}
          spellCheck
        />
        <div
          className={styles.markdownPreview}
          id="garden-markdown-preview"
          aria-label="Markdown preview"
          hidden={!showPreview}
        >
          {content.trim() ? (
            <ReactMarkdown>{content}</ReactMarkdown>
          ) : (
            <p className={styles.fieldHint}>Your preview will appear here as you write.</p>
          )}
        </div>
      </section>

      {state.error && (
        <p className={styles.formError} role="alert">{state.error}</p>
      )}

      <div className={styles.formActions}>
        <button
          className={styles.primaryButton}
          type="submit"
          name="intent"
          value={entry?.status === "published" ? "save" : "draft"}
          disabled={pending}
        >
          {pending ? "Saving…" : entry?.status === "published" ? "Save changes" : "Save draft"}
        </button>
        {entry?.status !== "published" && (
          <button
            className={styles.secondaryButton}
            type="submit"
            name="intent"
            value="publish"
            disabled={pending}
          >
            {pending ? "Saving…" : "Publish"}
          </button>
        )}
        {entry?.status === "published" && (
          <button
            className={styles.secondaryButton}
            type="submit"
            name="intent"
            value="unpublish"
            disabled={pending}
          >
            {pending ? "Saving…" : "Unpublish"}
          </button>
        )}
        <span className={styles.contentHint} aria-live="polite">
          {pending ? "Working…" : ""}
        </span>
      </div>
    </form>
  );
}
