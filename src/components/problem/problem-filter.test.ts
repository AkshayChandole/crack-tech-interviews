import { describe, expect, it } from "vitest";

import {
  collectFocusAreas,
  filterProblems,
  type ProblemSummary,
} from "@/components/problem/problem-filter";

const problem = (
  id: string,
  difficulty: ProblemSummary["difficulty"],
  focusAreas: string[],
): ProblemSummary => ({
  id,
  title: id,
  summary: "",
  href: `/system-design/problems/${id}`,
  difficulty,
  focusAreas,
  estimatedInterviewTime: 45,
  status: "published",
});

const problems = [
  problem("url-shortener", "foundational", ["hashing", "caching"]),
  problem("chat", "intermediate", ["websockets", "caching"]),
  problem("kv-store", "advanced", ["replication", "hashing"]),
];

const ids = (list: ProblemSummary[]) => list.map((p) => p.id);

describe("filterProblems", () => {
  it("returns everything without filters", () => {
    expect(ids(filterProblems(problems, {}))).toEqual([
      "url-shortener",
      "chat",
      "kv-store",
    ]);
  });

  it("filters by difficulty, focus area, or both", () => {
    expect(ids(filterProblems(problems, { difficulty: "advanced" }))).toEqual([
      "kv-store",
    ]);
    expect(ids(filterProblems(problems, { focusArea: "caching" }))).toEqual([
      "url-shortener",
      "chat",
    ]);
    expect(
      ids(
        filterProblems(problems, {
          difficulty: "foundational",
          focusArea: "replication",
        }),
      ),
    ).toEqual([]);
  });
});

describe("collectFocusAreas", () => {
  it("returns distinct focus areas alphabetically", () => {
    expect(collectFocusAreas(problems)).toEqual([
      "caching",
      "hashing",
      "replication",
      "websockets",
    ]);
  });
});
