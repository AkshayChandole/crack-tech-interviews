"use client";

import { useState } from "react";
import Link from "next/link";
import { ExternalLink, Lock, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { CompletedCount, CompletionMark } from "@/features/progress/components";
import { codingDifficulties } from "@/lib/content/coding";
import { codingDifficultyLabel, countLabel } from "@/lib/content/labels";

import { DifficultyBadge } from "./difficulty-badge";
import {
  type CodingFilters,
  type CodingPatternSummary,
  type CodingProblemSummary,
  filterPatterns,
} from "./coding-filter";

// Problems grouped by pattern, with difficulty and text filters. Filtering
// happens in the browser, so the page stays fully static.
export function CodingBrowser({
  patterns,
}: {
  patterns: CodingPatternSummary[];
}) {
  const [filters, setFilters] = useState<CodingFilters>({});
  const visible = filterPatterns(patterns, filters);
  const count = visible.reduce((sum, p) => sum + p.problems.length, 0);
  const hasFilters = Boolean(
    filters.difficulty || filters.query || filters.writtenOnly,
  );

  return (
    <div className="flex flex-col gap-8">
      <nav aria-label="Topics" className="flex flex-wrap gap-2">
        {patterns.map((pattern) => (
          <a
            key={pattern.id}
            href={`#${pattern.id}`}
            className="rounded-md bg-secondary px-2.5 py-1 text-sm text-secondary-foreground hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            {pattern.title}
            <span className="ml-1.5 text-muted-foreground">
              {pattern.problems.length}
            </span>
          </a>
        ))}
      </nav>

      <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
        <label className="relative flex items-center">
          <span className="sr-only">Filter problems</span>
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-2.5 size-4 text-muted-foreground"
          />
          <input
            type="search"
            value={filters.query ?? ""}
            onChange={(event) =>
              setFilters({ ...filters, query: event.target.value || undefined })
            }
            placeholder="Title, tag, or LeetCode #"
            className="h-8 w-full rounded-md border bg-background pr-2 pl-8 text-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none sm:w-64"
          />
        </label>

        <div
          role="group"
          aria-label="Difficulty"
          className="flex flex-wrap gap-1.5"
        >
          <Button
            variant={!filters.difficulty ? "secondary" : "ghost"}
            size="sm"
            aria-pressed={!filters.difficulty}
            onClick={() => setFilters({ ...filters, difficulty: undefined })}
          >
            All levels
          </Button>
          {codingDifficulties.map((difficulty) => (
            <Button
              key={difficulty}
              variant={
                filters.difficulty === difficulty ? "secondary" : "ghost"
              }
              size="sm"
              aria-pressed={filters.difficulty === difficulty}
              onClick={() => setFilters({ ...filters, difficulty })}
            >
              {codingDifficultyLabel(difficulty)}
            </Button>
          ))}
        </div>

        <Button
          variant={filters.writtenOnly ? "secondary" : "ghost"}
          size="sm"
          aria-pressed={Boolean(filters.writtenOnly)}
          onClick={() =>
            setFilters({
              ...filters,
              writtenOnly: !filters.writtenOnly || undefined,
            })
          }
        >
          Written only
        </Button>

        {hasFilters && (
          <Button variant="link" size="sm" onClick={() => setFilters({})}>
            Clear filters
          </Button>
        )}
      </div>

      <p className="-mt-4 text-sm text-muted-foreground" aria-live="polite">
        {countLabel(count, "problem")}
      </p>

      {visible.length > 0 ? (
        <div className="flex flex-col gap-12">
          {visible.map((pattern) => (
            <section
              key={pattern.id}
              id={pattern.id}
              aria-labelledby={`${pattern.id}-heading`}
              className="scroll-mt-20"
            >
              <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div className="flex flex-col gap-1">
                  <h2
                    id={`${pattern.id}-heading`}
                    className="text-2xl font-semibold tracking-tight"
                  >
                    {pattern.title}
                  </h2>
                  <p className="text-muted-foreground">{pattern.summary}</p>
                </div>
                <CompletedCount
                  ids={pattern.problems.flatMap((problem) =>
                    problem.href ? [problem.id] : [],
                  )}
                  className="w-40 shrink-0"
                />
              </div>
              <ul className="divide-y rounded-lg border">
                {pattern.problems.map((problem) => (
                  <li key={problem.id}>
                    <ProblemRow problem={problem} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      ) : (
        <p className="rounded-lg border border-dashed p-8 text-center text-muted-foreground">
          No problems match these filters.
        </p>
      )}
    </div>
  );
}

const rowClass = "flex items-center gap-4 px-4 py-3";

// Written problems link to their page; the rest are listed as coming soon,
// with a link to practice on LeetCode in the meantime.
function ProblemRow({ problem }: { problem: CodingProblemSummary }) {
  const number = (
    <span className="flex w-12 shrink-0 items-center gap-1 font-mono text-sm text-muted-foreground">
      {problem.leetcode ? (
        <>
          <span className="sr-only">LeetCode </span>
          {problem.leetcode.number}
          {problem.leetcode.premium && (
            <Lock aria-label="LeetCode Premium" className="size-3" />
          )}
        </>
      ) : (
        <span aria-hidden="true">–</span>
      )}
    </span>
  );
  const difficulty = (
    <DifficultyBadge
      difficulty={problem.difficulty}
      className="w-16 shrink-0 text-right"
    />
  );

  if (problem.href) {
    return (
      <Link
        href={problem.href}
        className={`${rowClass} transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none`}
      >
        {number}
        <span className="flex min-w-0 flex-1 items-center gap-2 font-medium">
          <span className="truncate">{problem.title}</span>
          <CompletionMark id={problem.id} />
        </span>
        {difficulty}
      </Link>
    );
  }

  return (
    <div className={rowClass}>
      {number}
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="truncate text-muted-foreground">{problem.title}</span>
        <span className="flex items-center gap-3">
          <span className="rounded-sm bg-secondary px-1.5 py-0.5 text-xs text-secondary-foreground">
            Coming soon
          </span>
          {problem.leetcode && (
            <a
              href={problem.leetcode.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-sm text-xs text-muted-foreground hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              <ExternalLink aria-hidden="true" className="size-3" />
              LeetCode
              <span className="sr-only">
                : {problem.title} (opens in a new tab)
              </span>
            </a>
          )}
        </span>
      </span>
      {difficulty}
    </div>
  );
}
