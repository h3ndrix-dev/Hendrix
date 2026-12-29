import "server-only";

export function getSupabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();

  if (!url || !publishableKey) {
    throw new Error("Supabase public configuration is missing.");
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(url);
  } catch {
    throw new Error("Supabase URL must be a valid project URL.");
  }

  if (
    parsedUrl.protocol !== "https:" &&
    (parsedUrl.protocol !== "http:" || process.env.NODE_ENV === "production")
  ) {
    throw new Error("Supabase URL must use HTTPS in production.");
  }
  if (parsedUrl.search || parsedUrl.hash) {
    throw new Error("Supabase URL must not include a query or fragment.");
  }

  if (/^\/rest\/v1\/?$/.test(parsedUrl.pathname)) {
    parsedUrl.pathname = "/";
  } else if (parsedUrl.pathname !== "/") {
    throw new Error("Supabase URL must be the project URL.");
  }

  return { url: parsedUrl.origin, publishableKey };
}
