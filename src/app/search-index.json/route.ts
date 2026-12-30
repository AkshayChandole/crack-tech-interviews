import type { SearchDocument } from "@/features/search/search";
import { conceptHref, content, itemHref } from "@/lib/content";

// Search index, prerendered at build time as a static JSON file. Built from
// the query layer, so drafts are only included where drafts are visible.
export function GET() {
  const items = content
    .getCategories()
    .flatMap((category) => [
      ...content.getLessons(category.id),
      ...content.getProblems(category.id),
    ]);

  const documents: SearchDocument[] = [
    ...items.map((item) => ({
      id: item.id,
      type: item.type,
      title: item.title,
      summary: item.summary,
      href: itemHref(item),
      headings: item.toc.flatMap((entry) => [
        entry.title,
        ...entry.items.map((child) => child.title),
      ]),
      terms: item.tags,
    })),
    ...content.getConcepts().map((concept) => ({
      id: concept.id,
      type: "concept" as const,
      title: concept.term,
      summary: concept.definition,
      href: conceptHref(concept.id),
      headings: [],
      terms: concept.aliases,
    })),
  ];

  return Response.json(documents);
}
