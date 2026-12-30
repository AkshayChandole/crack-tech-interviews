import Link from "next/link";
import { Clock } from "lucide-react";

import { difficultyLabel, slugLabel, statusLabel } from "@/lib/content/labels";

import type { ProblemSummary } from "./problem-filter";

export function ProblemCard({ problem }: { problem: ProblemSummary }) {
  return (
    <Link
      href={problem.href}
      className="group flex h-full flex-col gap-3 rounded-lg border p-5 transition-colors hover:border-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
    >
      <div className="flex flex-wrap items-center gap-2 text-xs">
        {problem.status !== "published" && (
          <span className="rounded-md bg-brand-subtle px-2 py-0.5 font-medium text-brand-subtle-foreground">
            {statusLabel(problem.status)}
          </span>
        )}
        <span className="rounded-md bg-secondary px-2 py-0.5 text-secondary-foreground">
          {difficultyLabel(problem.difficulty)}
        </span>
        <span className="flex items-center gap-1 text-muted-foreground">
          <Clock aria-hidden="true" className="size-3.5" />
          {problem.estimatedInterviewTime} min
        </span>
      </div>
      <h3 className="text-lg font-semibold tracking-tight group-hover:text-primary">
        {problem.title}
      </h3>
      <p className="text-sm text-muted-foreground">{problem.summary}</p>
      <p className="mt-auto text-xs text-muted-foreground">
        {problem.focusAreas.map(slugLabel).join(" · ")}
      </p>
    </Link>
  );
}
