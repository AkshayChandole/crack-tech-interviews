import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { CompletionMark } from "@/features/progress/components";
import { codingProblemHref, type PatternWithProblems } from "@/lib/content";
import { cn } from "@/lib/utils";

// Patterns and their problems. The current problem's pattern starts expanded;
// <details> keeps expand/collapse working without client JavaScript.
export function CodingSidebar({
  patterns,
  currentProblemId,
}: {
  patterns: PatternWithProblems[];
  currentProblemId: string;
}) {
  return (
    <nav aria-label="Coding problems" className="flex flex-col gap-1 text-sm">
      {patterns.map(({ pattern, problems }) => {
        const isCurrentPattern = problems.some(
          (problem) => problem.id === currentProblemId,
        );
        return (
          <details key={pattern.id} open={isCurrentPattern} className="group">
            <summary className="flex cursor-pointer list-none items-center gap-1.5 rounded-md px-2 py-1.5 font-medium text-foreground hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none [&::-webkit-details-marker]:hidden">
              <ChevronRight
                aria-hidden="true"
                className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-90"
              />
              {pattern.title}
            </summary>
            <ol className="mt-1 mb-2 ml-[1.1rem] flex flex-col border-l">
              {problems.map((problem) => {
                const isCurrent = problem.id === currentProblemId;
                return (
                  <li key={problem.id}>
                    <Link
                      href={codingProblemHref(problem.id)}
                      aria-current={isCurrent ? "page" : undefined}
                      className={cn(
                        "-ml-px flex items-center gap-2 border-l py-1.5 pr-2 pl-3 transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                        isCurrent
                          ? "border-primary font-medium text-primary"
                          : "border-transparent text-muted-foreground hover:border-border hover:text-foreground",
                      )}
                    >
                      {problem.title}
                      <CompletionMark id={problem.id} />
                    </Link>
                  </li>
                );
              })}
            </ol>
          </details>
        );
      })}
    </nav>
  );
}
