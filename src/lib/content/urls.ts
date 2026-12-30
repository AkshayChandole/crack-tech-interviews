// URL scheme from docs/content-model.md. Modules are deliberately not part of
// URLs, so reorganizing modules never breaks links.

export function categoryHref(categoryId: string): string {
  return `/${categoryId}`;
}

export function lessonHref(lesson: { category: string; id: string }): string {
  return `/${lesson.category}/${lesson.id}`;
}

export function problemsHref(categoryId: string): string {
  return `/${categoryId}/problems`;
}

export function problemHref(problem: { category: string; id: string }): string {
  return `/${problem.category}/problems/${problem.id}`;
}

export type LinkableItem =
  | { type: "lesson" | "problem"; category: string; id: string }
  | { type: "coding-problem"; id: string };

export function itemHref(item: LinkableItem): string {
  switch (item.type) {
    case "lesson":
      return lessonHref(item);
    case "problem":
      return problemHref(item);
    case "coding-problem":
      return codingProblemHref(item.id);
  }
}

export function conceptHref(conceptId: string): string {
  return `/concepts/${conceptId}`;
}

export function pathHref(pathId: string): string {
  return `/paths/${pathId}`;
}

export const codingHref = "/coding";

export function codingPatternHref(patternId: string): string {
  return `${codingHref}#${patternId}`;
}

export function codingProblemHref(problemId: string): string {
  return `${codingHref}/problems/${problemId}`;
}
