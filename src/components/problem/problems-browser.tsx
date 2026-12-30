"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { countLabel, difficultyLabel, slugLabel } from "@/lib/content/labels";

import { ProblemCard } from "./problem-card";
import {
  collectFocusAreas,
  filterProblems,
  type ProblemFilters,
  type ProblemSummary,
} from "./problem-filter";

const difficulties = ["foundational", "intermediate", "advanced"] as const;

// Problems grid with difficulty and focus-area filters. Filtering happens in
// the browser, so the page stays fully static.
export function ProblemsBrowser({ problems }: { problems: ProblemSummary[] }) {
  const [filters, setFilters] = useState<ProblemFilters>({});
  const focusAreas = collectFocusAreas(problems);
  const visible = filterProblems(problems, filters);
  const hasFilters = Boolean(filters.difficulty || filters.focusArea);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-end">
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
          {difficulties.map((difficulty) => (
            <Button
              key={difficulty}
              variant={
                filters.difficulty === difficulty ? "secondary" : "ghost"
              }
              size="sm"
              aria-pressed={filters.difficulty === difficulty}
              onClick={() => setFilters({ ...filters, difficulty })}
            >
              {difficultyLabel(difficulty)}
            </Button>
          ))}
        </div>

        <label className="flex items-center gap-2 text-sm">
          <span className="text-muted-foreground">Focus area</span>
          <select
            value={filters.focusArea ?? ""}
            onChange={(event) =>
              setFilters({
                ...filters,
                focusArea: event.target.value || undefined,
              })
            }
            className="h-8 rounded-md border bg-background px-2 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            <option value="">All</option>
            {focusAreas.map((area) => (
              <option key={area} value={area}>
                {slugLabel(area)}
              </option>
            ))}
          </select>
        </label>

        {hasFilters && (
          <Button variant="link" size="sm" onClick={() => setFilters({})}>
            Clear filters
          </Button>
        )}
      </div>

      <p className="text-sm text-muted-foreground" aria-live="polite">
        {countLabel(visible.length, "problem")}
      </p>

      {visible.length > 0 ? (
        <ul className="grid gap-4 sm:grid-cols-2">
          {visible.map((problem) => (
            <li key={problem.id}>
              <ProblemCard problem={problem} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-lg border border-dashed p-8 text-center text-muted-foreground">
          No problems match these filters.
        </p>
      )}
    </div>
  );
}
