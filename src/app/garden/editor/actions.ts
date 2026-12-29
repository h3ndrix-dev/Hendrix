"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireGardenUser } from "@/lib/garden-auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { GardenStatus } from "@/lib/supabase/database.types";
import type { GardenFormActionState } from "@/lib/garden-form-types";

function valueFrom(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function slugify(value: string) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120);
}

function parseTags(value: string) {
  const tags = value
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);

  return [...new Map(tags.map((tag) => [tag.toLocaleLowerCase(), tag])).values()];
}

function isValidSlug(value: string) {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
}

function isUniqueViolation(error: { code?: string; message?: string }) {
  return error.code === "23505" || /duplicate key/i.test(error.message ?? "");
}

export async function signOutGarden() {
  const supabase = await createSupabaseServerClient();
  await supabase.auth.signOut();
  redirect("/garden/sign-in");
}

export async function saveGardenEntry(
  _previousState: GardenFormActionState,
  formData: FormData,
): Promise<GardenFormActionState> {
  const user = await requireGardenUser();
  const title = valueFrom(formData, "title");
  const submittedSlug = valueFrom(formData, "slug");
  const slug = submittedSlug ? slugify(submittedSlug) : slugify(title);
  const summary = valueFrom(formData, "summary");
  const content = valueFrom(formData, "content");
  const tags = parseTags(valueFrom(formData, "tags"));
  const entryId = valueFrom(formData, "entryId");
  const intent = valueFrom(formData, "intent");

  if (!title || title.length > 140) {
    return { error: "Add a title of 140 characters or fewer." };
  }
  if (!slug || !isValidSlug(slug)) {
    return { error: "Use a slug with lowercase letters, numbers, and single hyphens." };
  }
  if (summary.length > 320) {
    return { error: "Keep the summary to 320 characters or fewer." };
  }
  if (content.length > 40000) {
    return { error: "This entry is too long. Keep the Markdown content under 40,000 characters." };
  }
  if (tags.length > 12 || tags.some((tag) => tag.length > 40)) {
    return { error: "Use up to 12 tags, each 40 characters or fewer." };
  }
  if (!["draft", "publish", "save", "unpublish"].includes(intent)) {
    return { error: "Choose a valid save action and try again." };
  }

  const supabase = await createSupabaseServerClient();
  let existing: {
    id: string;
    slug: string;
    status: GardenStatus;
    published_at: string | null;
  } | null = null;

  if (entryId) {
    const { data, error } = await supabase
      .from("garden_entries")
      .select("id,slug,status,published_at")
      .eq("id", entryId)
      .eq("user_id", user.id)
      .maybeSingle();

    if (error) return { error: "This entry could not be loaded for editing." };
    if (!data) return { error: "This entry is no longer available in your Garden." };
    existing = data;
  } else if (intent === "save" || intent === "unpublish") {
    return { error: "This entry could not be found. Start a new entry instead." };
  }

  const nextStatus: GardenStatus = intent === "publish"
    ? "published"
    : intent === "unpublish" || intent === "draft"
      ? "draft"
      : existing?.status ?? "draft";

  if (nextStatus === "published") {
    if (!summary) return { error: "Add a short summary before publishing." };
    if (!content.trim()) return { error: "Add some Markdown content before publishing." };
  }

  const publishedAt = nextStatus === "published"
    ? existing?.status === "published" && existing.published_at
      ? existing.published_at
      : new Date().toISOString()
    : null;
  const updatedAt = new Date().toISOString();

  if (existing) {
    const { error } = await supabase
      .from("garden_entries")
      .update({
        title,
        slug,
        summary,
        content,
        tags,
        status: nextStatus,
        published_at: publishedAt,
        updated_at: updatedAt,
      })
      .eq("id", existing.id)
      .eq("user_id", user.id);

    if (error) {
      return {
        error: isUniqueViolation(error)
          ? "That slug is already in use. Choose a different one."
          : "The entry could not be saved. Please try again.",
      };
    }

    revalidatePath("/garden");
    revalidatePath("/garden/" + existing.slug);
    revalidatePath("/garden/" + slug);
    redirect("/garden/editor/" + existing.id);
  }

  const { data, error } = await supabase
    .from("garden_entries")
    .insert({
      user_id: user.id,
      title,
      slug,
      summary,
      content,
      tags,
      status: nextStatus,
      created_at: updatedAt,
      published_at: publishedAt,
      updated_at: updatedAt,
    })
    .select("id")
    .single();

  if (error || !data) {
    return {
      error: error && isUniqueViolation(error)
        ? "That slug is already in use. Choose a different one."
        : "The entry could not be saved. Please try again.",
    };
  }

  revalidatePath("/garden");
  revalidatePath("/garden/" + slug);
  redirect("/garden/editor/" + data.id);
}

export async function deleteGardenEntry(formData: FormData) {
  const user = await requireGardenUser();
  const entryId = valueFrom(formData, "entryId");

  if (!entryId) redirect("/garden/editor?notice=delete-failed");

  let failed = false;
  try {
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase
      .from("garden_entries")
      .delete()
      .eq("id", entryId)
      .eq("user_id", user.id);
    failed = Boolean(error);
  } catch {
    failed = true;
  }

  if (failed) redirect("/garden/editor?notice=delete-failed");
  revalidatePath("/garden");
  redirect("/garden/editor?notice=deleted");
}
