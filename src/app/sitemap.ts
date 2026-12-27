import type { MetadataRoute } from "next";

import { getJournalEntries } from "@/content/journal";
import { projects } from "@/content/projects";

const publicRoutes = [
  "/",
  "/about",
  "/projects",
  "/photography",
  "/journal",
  "/garden",
  "/playground",
  "/contact",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const siteOrigin = process.env.SITE_URL?.trim();

  if (!siteOrigin) return [];

  const baseUrl = new URL(siteOrigin);

  const routes = [
    ...publicRoutes,
    ...projects.map((project) => `/projects/${project.slug}`),
    ...getJournalEntries().map((entry) => `/journal/${entry.slug}`),
  ];

  return routes.map((route) => ({
    url: new URL(route, baseUrl).toString(),
  }));
} 