import type { Metadata } from "next";

export function getSiteOrigin(): string | undefined {
  const configured = process.env.SITE_URL?.trim();

  if (configured) {
    try {
      const url = new URL(configured);
      if (url.protocol === "https:" || url.protocol === "http:") {
        return url.origin;
      }
    } catch {
      return undefined;
    }
  }

  const vercelProductionUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();

  if (vercelProductionUrl) {
    try {
      const url = new URL(
        vercelProductionUrl.startsWith("http://") ||
          vercelProductionUrl.startsWith("https://")
          ? vercelProductionUrl
          : `https://${vercelProductionUrl}`,
      );
      return url.origin;
    } catch {
      return undefined;
    }
  }

  return undefined;
}

export function createPageMetadata(title: string, description: string): Metadata {
  const siteOrigin = getSiteOrigin();
  const socialImage = siteOrigin
    ? new URL("/api/og", siteOrigin).toString()
    : undefined;

  return {
    title,
    description,
    openGraph: {
      type: "website",
      siteName: "HENDRIX",
      title,
      description,
      ...(socialImage ? { images: [socialImage] } : {}),
    },
    twitter: {
      card: socialImage ? "summary_large_image" : "summary",
      title,
      description,
      ...(socialImage ? { images: [socialImage] } : {}),
    },
  };
}
