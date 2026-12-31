import { describe, expect, it } from "vitest";

import {
  type CodingPatternSummary,
  type CodingProblemSummary,
  filterPatterns,
} from "./coding-filter";

function problem(
  id: string,
  difficulty: CodingProblemSummary["difficulty"],
  leetcodeNumber: number,
  tags: string[] = [],
): CodingProblemSummary {
  return {
    id,
    title: id.replace(/-/g, " "),
    href: `/coding/problems/${id}`,
    difficulty,
    leetcodeNumber,
    tags,
  };
}

const patterns: CodingPatternSummary[] = [
  {
    id: "hashing",
    title: "Hashing",
    summary: "S.",
    problems: [
      problem("two-sum", "easy", 1, ["hash-map"]),
      problem("group-anagrams", "medium", 49),
    ],
  },
  {
    id: "two-pointers",
    title: "Two pointers",
    summary: "S.",
    problems: [problem("trapping-rain-water", "hard", 42, ["prefix-max"])],
  },
];

const ids = (list: CodingPatternSummary[]) =>
  list.map((pattern) => [pattern.id, pattern.problems.map((p) => p.id)]);

describe("filterPatterns", () => {
  it("returns everything without filters", () => {
    expect(filterPatterns(patterns, {})).toEqual(patterns);
  });

  it("filters by difficulty and drops empty patterns", () => {
    expect(ids(filterPatterns(patterns, { difficulty: "medium" }))).toEqual([
      ["hashing", ["group-anagrams"]],
    ]);
  });

  it("matches titles case-insensitively", () => {
    expect(ids(filterPatterns(patterns, { query: "RAIN" }))).toEqual([
      ["two-pointers", ["trapping-rain-water"]],
    ]);
  });

  it("matches LeetCode numbers exactly, with or without #", () => {
    expect(ids(filterPatterns(patterns, { query: "#1" }))).toEqual([
      ["hashing", ["two-sum"]],
    ]);
    expect(ids(filterPatterns(patterns, { query: "4" }))).toEqual([]);
  });

  it("matches tags, treating spaces as hyphens", () => {
    expect(ids(filterPatterns(patterns, { query: "hash map" }))).toEqual([
      ["hashing", ["two-sum"]],
    ]);
  });

  it("combines difficulty and query", () => {
    expect(
      filterPatterns(patterns, { difficulty: "easy", query: "rain" }),
    ).toEqual([]);
  });
});
