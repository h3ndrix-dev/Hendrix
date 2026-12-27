import type { Metadata } from "next";

const siteOrigin = process.env.SITE_URL?.trim();
const socialImage = siteOrigin ? new URL("/api/og", siteOrigin).toString() : undefined;

export function createPageMetadata(title: string, description: string): Metadata {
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
