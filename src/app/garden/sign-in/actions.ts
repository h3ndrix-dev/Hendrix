"use server";

import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function signInWithPassword(formData: FormData) {
  const email = formData.get("email");
  const password = formData.get("password");

  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email.trim() ||
    !password
  ) {
    redirect("/garden/sign-in?error=credentials");
  }

  let failed = false;

  try {
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    failed = Boolean(error);
  } catch {
    redirect("/garden/sign-in?error=unavailable");
  }

  if (failed) redirect("/garden/sign-in?error=credentials");
  redirect("/garden/editor");
}
