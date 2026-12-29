import type { MetadataRoute } from "next";
import { connection } from "next/server";

import { getJournalEntries } from "@/content/journal";
import { projects } from "@/content/projects";
import { getPublishedGardenEntries } from "@/lib/garden-data";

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

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteOrigin = process.env.SITE_URL?.trim();

  if (!siteOrigin) return [];

  await connection();
  const baseUrl = new URL(siteOrigin);
  const gardenEntries = await getPublishedGardenEntries();

  const routes = [
    ...publicRoutes,
    ...projects.map((project) => "/projects/" + project.slug),
    ...getJournalEntries().map((entry) => "/journal/" + entry.slug),
    ...(gardenEntries.ok
      ? gardenEntries.data.map((entry) => "/garden/" + entry.slug)
      : []),
  ];

  return routes.map((route) => ({
    url: new URL(route, baseUrl).toString(),
  }));
}
