import MiniSearch from "minisearch";

// One searchable entry. Built at build time from the content query layer
// (see app/search-index.json/route.ts), so it only contains visible content.
export interface SearchDocument {
  id: string;
  type: "lesson" | "problem" | "coding-problem" | "concept";
  title: string;
  summary: string;
  href: string;
  // Section headings (lessons, problems) and aliases (concepts).
  headings: string[];
  terms: string[];
}

export type SearchResult = Pick<
  SearchDocument,
  "id" | "type" | "title" | "summary" | "href"
>;

export function createSearchIndex(documents: SearchDocument[]) {
  const index = new MiniSearch<SearchDocument>({
    // Entries can share an id across types (a concept and its lesson), so the
    // index key includes the type.
    idField: "key",
    fields: ["title", "terms", "headings", "summary"],
    storeFields: ["id", "type", "title", "summary", "href"],
    extractField: (document, field) => {
      if (field === "key") return `${document.type}:${document.id}`;
      const value = document[field as keyof SearchDocument];
      return Array.isArray(value) ? value.join(" ") : value;
    },
    searchOptions: {
      boost: { title: 3, terms: 2, headings: 1.5 },
      prefix: true,
      fuzzy: 0.2,
    },
  });
  index.addAll(documents);
  return index;
}

export function search(
  index: MiniSearch<SearchDocument>,
  query: string,
  limit = 8,
): SearchResult[] {
  if (!query.trim()) return [];
  return index
    .search(query)
    .slice(0, limit)
    .map((hit) => ({
      id: hit.id as string,
      type: hit.type as SearchResult["type"],
      title: hit.title as string,
      summary: hit.summary as string,
      href: hit.href as string,
    }));
}
