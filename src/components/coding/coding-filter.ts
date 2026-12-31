import type { codingDifficulties } from "@/lib/content/coding";

// Serializable shapes passed to the Coding hub's client component (no MDX).
export interface CodingProblemSummary {
  id: string;
  title: string;
  href: string;
  difficulty: (typeof codingDifficulties)[number];
  leetcodeNumber: number;
  tags: string[];
}

export interface CodingPatternSummary {
  id: string;
  title: string;
  summary: string;
  problems: CodingProblemSummary[];
}

export interface CodingFilters {
  difficulty?: CodingProblemSummary["difficulty"];
  query?: string;
}

// Keeps each pattern's matching problems (by difficulty and by title, tag, or
// LeetCode number), dropping patterns with no matches.
export function filterPatterns(
  patterns: CodingPatternSummary[],
  { difficulty, query }: CodingFilters,
): CodingPatternSummary[] {
  const needle = query?.trim().toLowerCase() ?? "";
  const matches = (problem: CodingProblemSummary) =>
    (!difficulty || problem.difficulty === difficulty) &&
    (!needle ||
      problem.title.toLowerCase().includes(needle) ||
      String(problem.leetcodeNumber) === needle.replace(/^#/, "") ||
      problem.tags.some((tag) => tag.includes(needle.replace(/\s+/g, "-"))));

  return patterns.flatMap((pattern) => {
    const problems = pattern.problems.filter(matches);
    return problems.length > 0 ? [{ ...pattern, problems }] : [];
  });
}
