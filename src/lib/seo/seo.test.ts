import { describe, expect, it } from "vitest";

import type { CodingProblem, Lesson, Problem } from "#site/content";
import { createContentQueries } from "@/lib/content/queries";
import {
  articleJsonLd,
  breadcrumbJsonLd,
  serializeJsonLd,
} from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";
import { buildSitemap } from "@/lib/seo/sitemap";

const item = {
  category: "system-design" as const,
  summary: "Summary.",
  difficulty: "foundational" as const,
  seniority: ["senior" as const],
  prerequisites: [],
  related: [],
  concepts: [],
  tags: [],
  authors: ["akshay"],
  updated: "2026-12-30",
  toc: [],
  metadata: { readingTime: 1, wordCount: 100 },
  body: "",
};

const lesson = (id: string, status: Lesson["status"]): Lesson => ({
  ...item,
  id,
  title: id,
  type: "lesson",
  module: "data",
  kind: "concept",
  status,
  review:
    status === "published" ? { by: "akshay", date: "2026-12-30" } : undefined,
});

const problem: Problem = {
  ...item,
  id: "chat",
  title: "Chat",
  type: "problem",
  status: "published",
  review: { by: "akshay", date: "2026-12-30" },
  companies: [],
  estimatedInterviewTime: 45,
  focusAreas: ["websockets"],
};

const source = {
  lessons: [lesson("sharding", "published"), lesson("draft", "draft")],
  problems: [problem],
  concepts: [
    { id: "quorum", term: "Quorum", aliases: [], definition: "x", body: "" },
  ],
  paths: [
    {
      id: "staff",
      title: "Staff",
      audience: "x",
      description: "x",
      groups: [{ title: "Week 1", items: ["sharding"] }],
    },
  ],
  modules: [
    {
      id: "data",
      category: "system-design" as const,
      title: "Data",
      summary: "x",
      items: ["sharding", "draft"],
    },
  ],
  categories: [
    {
      id: "system-design" as const,
      title: "System Design",
      summary: "x",
      modules: ["data"],
      problems: ["chat"],
    },
  ],
  diagrams: [],
  scenarios: [],
  codingProblems: (["published", "draft"] as const).map(
    (status) =>
      ({
        id: status === "published" ? "two-sum" : "coding-draft",
        type: "coding-problem",
        title: "Two Sum",
        summary: "x",
        difficulty: "easy",
        pattern: "hashing",
        tags: [],
        leetcode: { number: 1, url: "https://leetcode.com/problems/two-sum/" },
        approaches: [],
        related: [],
        status,
        authors: ["akshay"],
        updated: "2026-12-31",
        toc: [],
        metadata: { readingTime: 1, wordCount: 1 },
        body: "",
      }) satisfies CodingProblem,
  ),
  codingPatterns: [
    {
      id: "hashing",
      title: "Hashing",
      summary: "x",
      problems: ["two-sum", "coding-draft"],
    },
  ],
  codingTrack: { title: "Coding", summary: "x", patterns: ["hashing"] },
};

describe("buildSitemap", () => {
  const urls = buildSitemap(
    createContentQueries(source, { includeDrafts: false }),
    "https://example.com",
  ).map((entry) => entry.url);

  it("lists every public page with absolute URLs", () => {
    expect(urls).toEqual([
      "https://example.com",
      "https://example.com/concepts",
      "https://example.com/paths",
      "https://example.com/system-design",
      "https://example.com/system-design/problems",
      "https://example.com/system-design/sharding",
      "https://example.com/system-design/problems/chat",
      "https://example.com/coding",
      "https://example.com/coding/problems/two-sum",
      "https://example.com/concepts/quorum",
      "https://example.com/paths/staff",
    ]);
  });

  it("leaves out drafts", () => {
    expect(urls).not.toContain("https://example.com/system-design/draft");
    expect(urls).not.toContain(
      "https://example.com/coding/problems/coding-draft",
    );
  });
});

describe("pageMetadata", () => {
  it("sets the canonical URL and social fields", () => {
    const metadata = pageMetadata({
      title: "Sharding",
      description: "Split data.",
      path: "/system-design/sharding",
      type: "article",
      modifiedTime: "2026-12-30",
    });
    expect(metadata.alternates?.canonical).toBe("/system-design/sharding");
    expect(metadata.openGraph).toMatchObject({
      title: "Sharding",
      url: "/system-design/sharding",
      type: "article",
      modifiedTime: "2026-12-30",
    });
    expect(metadata.twitter).toMatchObject({ card: "summary_large_image" });
  });
});

describe("JSON-LD", () => {
  it("describes a lesson as a TechArticle", () => {
    const data = articleJsonLd(
      { ...lesson("sharding", "published"), url: "https://example.com/x" },
      "Site",
    );
    expect(data).toMatchObject({
      "@type": "TechArticle",
      headline: "sharding",
      dateModified: "2026-12-30",
      learningResourceType: "Lesson",
      author: [{ "@type": "Person", name: "akshay" }],
    });
  });

  it("numbers breadcrumb items from 1", () => {
    const data = breadcrumbJsonLd([
      { name: "A", url: "https://example.com/a" },
      { name: "B", url: "https://example.com/b" },
    ]);
    expect(data.itemListElement.map((entry) => entry.position)).toEqual([1, 2]);
  });

  it("escapes < so the JSON can't close its script tag", () => {
    expect(serializeJsonLd({ title: "</script><b>" })).not.toContain("</");
  });
});
