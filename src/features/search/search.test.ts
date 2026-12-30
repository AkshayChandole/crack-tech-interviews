import { describe, expect, it } from "vitest";

import {
  createSearchIndex,
  search,
  type SearchDocument,
} from "@/features/search/search";

const documents: SearchDocument[] = [
  {
    id: "load-balancing",
    type: "lesson",
    title: "Load Balancing",
    summary: "Spread traffic across servers.",
    href: "/system-design/load-balancing",
    headings: ["Health checks", "Trade-offs"],
    terms: [],
  },
  {
    id: "url-shortener",
    type: "problem",
    title: "Design a URL Shortener",
    summary: "Short links at scale.",
    href: "/system-design/problems/url-shortener",
    headings: ["Deep dives", "Data model"],
    terms: [],
  },
  {
    id: "consistent-hashing",
    type: "concept",
    title: "Consistent hashing",
    summary: "Keys and nodes on a ring.",
    href: "/concepts/consistent-hashing",
    headings: [],
    terms: ["hash ring"],
  },
  {
    id: "replication",
    type: "lesson",
    title: "Replication",
    summary: "Copies of data on many machines.",
    href: "/system-design/replication",
    headings: [],
    terms: [],
  },
  {
    // Same id as the lesson, different type.
    id: "replication",
    type: "concept",
    title: "Replication",
    summary: "Keeping copies of data.",
    href: "/concepts/replication",
    headings: [],
    terms: [],
  },
];

const index = createSearchIndex(documents);
const ids = (query: string) => search(index, query).map((r) => r.id);

describe("search", () => {
  it("finds items by title, with prefix matching", () => {
    expect(ids("load bal")[0]).toBe("load-balancing");
    expect(ids("short")[0]).toBe("url-shortener");
  });

  it("finds concepts by alias", () => {
    expect(ids("hash ring")[0]).toBe("consistent-hashing");
  });

  it("finds items by section heading", () => {
    expect(ids("health checks")).toContain("load-balancing");
  });

  it("tolerates small typos", () => {
    expect(ids("replicaton")).toContain("replication");
  });

  it("keeps entries that share an id across types", () => {
    const types = search(index, "replication")
      .filter((r) => r.id === "replication")
      .map((r) => r.type)
      .sort();
    expect(types).toEqual(["concept", "lesson"]);
  });

  it("returns nothing for an empty query and respects the limit", () => {
    expect(search(index, "   ")).toEqual([]);
    expect(search(index, "a", 2).length).toBeLessThanOrEqual(2);
  });

  it("returns display fields for each result", () => {
    expect(search(index, "url shortener")[0]).toEqual({
      id: "url-shortener",
      type: "problem",
      title: "Design a URL Shortener",
      summary: "Short links at scale.",
      href: "/system-design/problems/url-shortener",
    });
  });
});
