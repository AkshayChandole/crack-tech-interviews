// Serializable problem summary passed to client components (no MDX body).
export interface ProblemSummary {
  id: string;
  title: string;
  summary: string;
  href: string;
  difficulty: "foundational" | "intermediate" | "advanced";
  focusAreas: string[];
  estimatedInterviewTime: number;
  status: "draft" | "in-review" | "published";
}

export interface ProblemFilters {
  difficulty?: ProblemSummary["difficulty"];
  focusArea?: string;
}

export function filterProblems(
  problems: ProblemSummary[],
  { difficulty, focusArea }: ProblemFilters,
): ProblemSummary[] {
  return problems.filter(
    (problem) =>
      (!difficulty || problem.difficulty === difficulty) &&
      (!focusArea || problem.focusAreas.includes(focusArea)),
  );
}

// Distinct focus areas across problems, alphabetically.
export function collectFocusAreas(problems: ProblemSummary[]): string[] {
  return [...new Set(problems.flatMap((problem) => problem.focusAreas))].sort();
}
