// schema.org structured data for search engines.

interface ArticleInput {
  title: string;
  summary: string;
  url: string;
  updated: string;
  authors: string[];
  difficulty: string;
  type: "lesson" | "problem" | "coding-problem";
}

export function articleJsonLd(item: ArticleInput, siteName: string) {
  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: item.title,
    description: item.summary,
    url: item.url,
    dateModified: item.updated,
    author: item.authors.map((name) => ({ "@type": "Person", name })),
    publisher: { "@type": "Organization", name: siteName },
    proficiencyLevel: ["foundational", "easy"].includes(item.difficulty)
      ? "Beginner"
      : "Expert",
    learningResourceType:
      item.type === "lesson" ? "Lesson" : "Practice problem",
  };
}

export function breadcrumbJsonLd(crumbs: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: crumb.url,
    })),
  };
}

// JSON for a <script> tag: escapes "<" so content can't close the tag.
export function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
