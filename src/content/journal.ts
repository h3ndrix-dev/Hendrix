export type JournalEntry = {
  slug: string;
  title: string;
  summary: string;
  publishedAt?: string;
  tags?: readonly string[];
  body: readonly string[];
};

// Add an entry only after its writing and any publication date have been supplied.
export const journalEntries: readonly JournalEntry[] = [];
