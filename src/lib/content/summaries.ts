import type { ProblemSummary } from "@/components/problem/problem-filter";

import { problemHref } from "./urls";

// Strips a problem down to what list views need, so MDX bodies stay out of
// client component props.
export function toProblemSummary(problem: {
  id: string;
  title: string;
  summary: string;
  category: string;
  difficulty: ProblemSummary["difficulty"];
  focusAreas: string[];
  estimatedInterviewTime: number;
  status: ProblemSummary["status"];
}): ProblemSummary {
  return {
    id: problem.id,
    title: problem.title,
    summary: problem.summary,
    href: problemHref(problem),
    difficulty: problem.difficulty,
    focusAreas: problem.focusAreas,
    estimatedInterviewTime: problem.estimatedInterviewTime,
    status: problem.status,
  };
}
