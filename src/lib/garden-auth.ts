import "server-only";

import { cache } from "react";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const getGardenUser = cache(async () => {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.getUser();

  if (error || !data.user) return null;
  return data.user;
});

export async function requireGardenUser() {
  const user = await getGardenUser();
  if (!user) redirect("/garden/sign-in");
  return user;
}
