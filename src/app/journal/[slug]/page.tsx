import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown, { type Components } from "react-markdown";
import ShareArticleButton from "@/components/share-article-button";
import { createPageMetadata, getSiteOrigin } from "@/lib/page-metadata";
import {
  getJournalArticlePath,
  getJournalEntries,
  getJournalEntry,
} from "@/content/journal";
import styles from "./entry.module.css";

const markdownComponents: Components = {
  img: ({ src, alt, title }) => {
    if (typeof src !== "string" || src.trim().length === 0) {
      return null;
    }

    return (
      // eslint-disable-next-line @next/next/no-img-element -- Markdown images have unknown natural dimensions, so native img preserves aspect ratio without cropping.
      <img
        className={styles.articleImage}
        src={src}
        alt={alt ?? ""}
        title={title}
        loading="lazy"
        decoding="async"
      />
    );
  },
};

export function generateStaticParams() {
  return getJournalEntries().map((entry) => ({
    slug: entry.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = getJournalEntry(slug);

  if (!entry) {
    return createPageMetadata(
      "Journal entry — HENDRIX",
      "An article or note from the HENDRIX journal.",
    );
  }

  const siteOrigin = getSiteOrigin();
  const articlePath = getJournalArticlePath(entry.slug);
  const canonicalUrl = siteOrigin
    ? new URL(articlePath, siteOrigin).toString()
    : undefined;
  const primaryImage = entry.primaryImage;
  const imagePath = primaryImage?.url ?? "/api/og";
  const imageAlt =
    primaryImage?.alt ||
    (primaryImage
      ? entry.title
      : "HENDRIX — Technology, creativity, and everything between.");
  const socialImage = siteOrigin
    ? {
        url: new URL(imagePath, siteOrigin).toString(),
        alt: imageAlt,
        ...(!primaryImage ? { width: 1200, height: 630 } : {}),
      }
    : undefined;

  return {
    title: `${entry.title} — HENDRIX`,
    description: entry.summary,
    ...(canonicalUrl ? { alternates: { canonical: canonicalUrl } } : {}),
    openGraph: {
      type: "article",
      siteName: "HENDRIX",
      title: entry.title,
      description: entry.summary,
      ...(canonicalUrl ? { url: canonicalUrl } : {}),
      ...(entry.publishedAt ? { publishedTime: entry.publishedAt } : {}),
      ...(entry.tags.length > 0 ? { tags: [...entry.tags] } : {}),
      ...(socialImage ? { images: [socialImage] } : {}),
    },
    twitter: {
      card: socialImage ? "summary_large_image" : "summary",
      title: entry.title,
      description: entry.summary,
      ...(socialImage ? { images: [socialImage] } : {}),
    },
  };
}

export default async function JournalEntryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getJournalEntry(slug);

  if (!entry) {
    notFound();
  }

  const siteOrigin = getSiteOrigin();
  const canonicalUrl = siteOrigin
    ? new URL(getJournalArticlePath(entry.slug), siteOrigin).toString()
    : undefined;

  return (
    <div className={`container ${styles.entryPage}`}>
      <article>
        <header className={styles.entryHeader}>
          <Link className={styles.backLink} href="/journal">
            ← All journal entries
          </Link>

          <div className={styles.entryMeta}>
            {entry.publishedAt && (
              <time dateTime={entry.publishedAt}>{entry.publishedAt}</time>
            )}

            {entry.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>

          <h1>{entry.title}</h1>
          <p className={styles.summary}>{entry.summary}</p>
        </header>

        <div className={styles.articleBody}>
          <ReactMarkdown components={markdownComponents}>
            {entry.body}
          </ReactMarkdown>
        </div>

        <footer className={styles.articleFooter}>
          <ShareArticleButton
            title={entry.title}
            description={entry.summary}
            canonicalUrl={canonicalUrl}
          />
        </footer>
      </article>
    </div>
  );
}