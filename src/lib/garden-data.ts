import "server-only";

import { createPublicSupabaseClient } from "@/lib/supabase/public";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { GardenEntryRow } from "@/lib/supabase/database.types";

export type PublishedGardenCard = Pick<
  GardenEntryRow,
  "title" | "slug" | "summary" | "tags" | "published_at"
>;

export type PublishedGardenEntry = PublishedGardenCard & Pick<GardenEntryRow, "content">;

export type GardenQueryResult<T> =
  | { ok: true; data: T }
  | { ok: false; data: null };

export async function getPublishedGardenEntries(): Promise<
  GardenQueryResult<PublishedGardenCard[]>
> {
  try {
    const supabase = createPublicSupabaseClient();
    const { data, error } = await supabase
      .from("garden_entries")
      .select("title,slug,summary,tags,published_at")
      .eq("status", "published")
      .order("published_at", { ascending: false, nullsFirst: false });

    if (error || !data) return { ok: false, data: null };
    return { ok: true, data };
  } catch {
    return { ok: false, data: null };
  }
}

export async function getPublishedGardenEntry(
  slug: string,
): Promise<GardenQueryResult<PublishedGardenEntry | null>> {
  try {
    const supabase = createPublicSupabaseClient();
    const { data, error } = await supabase
      .from("garden_entries")
      .select("title,slug,summary,tags,published_at,content")
      .eq("status", "published")
      .eq("slug", slug)
      .maybeSingle();

    if (error) return { ok: false, data: null };
    return { ok: true, data };
  } catch {
    return { ok: false, data: null };
  }
}

export async function getOwnerGardenEntries(userId: string): Promise<
  GardenQueryResult<GardenEntryRow[]>
> {
  try {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase
      .from("garden_entries")
      .select("*")
      .eq("user_id", userId)
      .order("updated_at", { ascending: false });

    if (error || !data) return { ok: false, data: null };
    return { ok: true, data };
  } catch {
    return { ok: false, data: null };
  }
}

export async function getOwnerGardenEntry(
  entryId: string,
  userId: string,
): Promise<GardenQueryResult<GardenEntryRow | null>> {
  try {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase
      .from("garden_entries")
      .select("*")
      .eq("id", entryId)
      .eq("user_id", userId)
      .maybeSingle();

    if (error) return { ok: false, data: null };
    return { ok: true, data };
  } catch {
    return { ok: false, data: null };
  }
}

export function formatGardenDate(value: string | null | undefined) {
  if (!value) return "";

  const dateOnly = value.slice(0, 10);
  const parsed = new Date(dateOnly + "T12:00:00Z");
  if (Number.isNaN(parsed.getTime())) return value;

  return new Intl.DateTimeFormat("en-NG", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}
