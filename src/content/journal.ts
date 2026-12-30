import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type JournalImage = {
  url: string;
  alt: string;
};

export type JournalEntry = {
  slug: string;
  title: string;
  summary: string;
  publishedAt?: string;
  tags: readonly string[];
  body: string;
  primaryImage?: JournalImage;
};

const journalDirectory = path.join(process.cwd(), "content", "journal");
const publicDirectory = path.resolve(process.cwd(), "public");

function stripCodeFromMarkdown(markdown: string): string {
  return markdown
    .replace(/```[\s\S]*?```/g, "")
    .replace(/~~~[\s\S]*?~~~/g, "")
    .replace(/`[^`\n]*`/g, "");
}

function resolvePublicImagePath(rawSrc: string): string | undefined {
  const trimmed = rawSrc.trim();

  if (!trimmed.startsWith("/") || trimmed.startsWith("//")) {
    return undefined;
  }

  const pathname = trimmed.split(/[?#]/, 1)[0];
  let decodedPathname = pathname;

  try {
    decodedPathname = decodeURIComponent(pathname);
  } catch {
    return undefined;
  }

  const candidate = path.resolve(
    publicDirectory,
    decodedPathname.replace(/^\/+/, ""),
  );

  if (
    candidate !== publicDirectory &&
    !candidate.startsWith(publicDirectory + path.sep)
  ) {
    return undefined;
  }

  if (!fs.existsSync(candidate)) {
    return undefined;
  }

  try {
    if (!fs.statSync(candidate).isFile()) {
      return undefined;
    }
  } catch {
    return undefined;
  }

  return trimmed.replace(/ /g, "%20");
}

export function extractPrimaryLocalImage(
  markdown: string,
): JournalImage | undefined {
  const searchable = stripCodeFromMarkdown(markdown);
  const imagePattern =
    /!\[((?:\\.|[^\]])*)\]\(\s*(?:<([^>]+)>|([^\s)]+))(?:\s+(?:"[^"]*"|'[^']*'|\([^)]*\)))?\s*\)/g;

  for (const match of searchable.matchAll(imagePattern)) {
    const rawSrc = match[2] ?? match[3];
    if (!rawSrc) {
      continue;
    }

    const resolvedUrl = resolvePublicImagePath(rawSrc);
    if (!resolvedUrl) {
      continue;
    }

    const alt = (match[1] ?? "")
      .replace(/\\([\\`*_{}[\]()#+\-.!])/g, "$1")
      .trim();

    return {
      url: resolvedUrl,
      alt,
    };
  }

  return undefined;
}

export function getJournalArticlePath(slug: string): string {
  return `/journal/${encodeURIComponent(slug)}`;
}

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

    const body = content.trim();

    entries.push({
      slug: path.basename(file, ".md"),
      title: data.title,
      summary: data.summary,
      publishedAt,
      tags,
      body,
      primaryImage: extractPrimaryLocalImage(body),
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