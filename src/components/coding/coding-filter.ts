import type { codingDifficulties } from "@/lib/content/coding";

// Serializable shapes passed to the Coding hub's client component (no MDX).
export interface CodingProblemSummary {
  id: string;
  title: string;
  // Page of a written problem; absent for problems that are coming soon.
  href?: string;
  difficulty: (typeof codingDifficulties)[number];
  leetcode?: { number: number; url: string; premium?: boolean };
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
  // Hide problems that are coming soon.
  writtenOnly?: boolean;
}

// Keeps each pattern's matching problems (by difficulty, availability, and by
// title, tag, or LeetCode number), dropping patterns with no matches.
export function filterPatterns(
  patterns: CodingPatternSummary[],
  { difficulty, query, writtenOnly }: CodingFilters,
): CodingPatternSummary[] {
  const needle = query?.trim().toLowerCase() ?? "";
  const matches = (problem: CodingProblemSummary) =>
    (!difficulty || problem.difficulty === difficulty) &&
    (!writtenOnly || Boolean(problem.href)) &&
    (!needle ||
      problem.title.toLowerCase().includes(needle) ||
      (problem.leetcode !== undefined &&
        String(problem.leetcode.number) === needle.replace(/^#/, "")) ||
      problem.tags.some((tag) => tag.includes(needle.replace(/\s+/g, "-"))));

  return patterns.flatMap((pattern) => {
    const problems = pattern.problems.filter(matches);
    return problems.length > 0 ? [{ ...pattern, problems }] : [];
  });
}
