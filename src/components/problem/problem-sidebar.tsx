import Link from "next/link";

import { CompletionMark } from "@/features/progress/components";
import { problemHref, problemsHref } from "@/lib/content";
import { cn } from "@/lib/utils";

interface SidebarProblem {
  id: string;
  title: string;
  category: string;
}

export function ProblemSidebar({
  categoryId,
  problems,
  currentProblemId,
}: {
  categoryId: string;
  problems: SidebarProblem[];
  currentProblemId: string;
}) {
  return (
    <nav aria-label="Problems" className="flex flex-col gap-2 text-sm">
      <Link
        href={problemsHref(categoryId)}
        className="rounded-md px-2 py-1.5 font-medium hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      >
        All problems
      </Link>
      <ol className="ml-2 flex flex-col border-l">
        {problems.map((problem) => {
          const isCurrent = problem.id === currentProblemId;
          return (
            <li key={problem.id}>
              <Link
                href={problemHref(problem)}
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
    </nav>
  );
}
