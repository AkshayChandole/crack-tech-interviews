import type { MetadataRoute } from "next";

import type { ContentQueries } from "@/lib/content/queries";
import {
  categoryHref,
  codingHref,
  codingProblemHref,
  conceptHref,
  itemHref,
  pathHref,
  problemsHref,
} from "@/lib/content/urls";

// Every public, visible page. Drafts are excluded by the query layer.
export function buildSitemap(
  content: ContentQueries,
  baseUrl: string,
): MetadataRoute.Sitemap {
  const url = (path: string) => `${baseUrl}${path === "/" ? "" : path}`;
  const entries: MetadataRoute.Sitemap = [
    { url: url("/"), priority: 1 },
    { url: url("/concepts"), priority: 0.6 },
    { url: url("/paths"), priority: 0.6 },
  ];

  for (const category of content.getCategories()) {
    entries.push({ url: url(categoryHref(category.id)), priority: 0.9 });
    entries.push({ url: url(problemsHref(category.id)), priority: 0.8 });
    for (const item of [
      ...content.getLessons(category.id),
      ...content.getProblems(category.id),
    ]) {
      entries.push({
        url: url(itemHref(item)),
        lastModified: item.updated,
        priority: 0.8,
      });
    }
  }
  entries.push({ url: url(codingHref), priority: 0.9 });
  for (const problem of content.getCodingProblems()) {
    entries.push({
      url: url(codingProblemHref(problem.id)),
      lastModified: problem.updated,
      priority: 0.8,
    });
  }
  for (const concept of content.getConcepts()) {
    entries.push({ url: url(conceptHref(concept.id)), priority: 0.5 });
  }
  for (const path of content.getPaths()) {
    entries.push({ url: url(pathHref(path.id)), priority: 0.6 });
  }
  return entries;
}
