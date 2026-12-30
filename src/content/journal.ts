import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type JournalEntry = {
  slug: string;
  title: string;
  summary: string;
  publishedAt?: string;
  tags: readonly string[];
  body: string;
};

const journalDirectory = path.join(process.cwd(), "content", "journal");

function readJournalFiles(): JournalEntry[] {
  if (!fs.existsSync(journalDirectory)) {
    return [];
  }

  const files = fs
    .readdirSync(journalDirectory)
    .filter((file) => file.endsWith(".md"));

  const entries: JournalEntry[] = [];

  for (const file of files) {
    const fullPath = path.join(journalDirectory, file);
    const fileContents = fs.readFileSync(fullPath, "utf8");
    const { data, content } = matter(fileContents);

    if (data.draft === true) {
      continue;
    }

    if (
      typeof data.title !== "string" ||
      typeof data.summary !== "string"
    ) {
      continue;
    }

    const rawDate = data.date;
    const publishedAt =
      rawDate instanceof Date
        ? rawDate.toISOString().slice(0, 10)
        : typeof rawDate === "string"
          ? rawDate
          : undefined;

    const tags = Array.isArray(data.tags)
      ? data.tags.filter(
          (tag: unknown): tag is string => typeof tag === "string",
        )
      : [];

    entries.push({
      slug: path.basename(file, ".md"),
      title: data.title,
      summary: data.summary,
      publishedAt,
      tags,
      body: content.trim(),
    });
  }

  return entries.sort((a, b) => {
    return (b.publishedAt ?? "").localeCompare(a.publishedAt ?? "");
  });
}

export function getJournalEntries(): JournalEntry[] {
  return readJournalFiles();
}

export function getJournalEntry(slug: string): JournalEntry | undefined {
  let decodedSlug = slug;

  try {
    decodedSlug = decodeURIComponent(slug);
  } catch {
    decodedSlug = slug;
  }

  return readJournalFiles().find(
    (entry) => entry.slug === slug || entry.slug === decodedSlug,
  );
}