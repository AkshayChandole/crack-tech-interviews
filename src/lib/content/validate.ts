import { type ApproachId, approachSectionTitles } from "@/lib/content/coding";
import { type Scenario, validateScenario } from "@/lib/scenarios/engine";

export { approachSectionTitles };

// Cross-content checks that a per-file schema can't express: references must
// resolve, ids must be unique, prerequisites must not form cycles, published
// content must be reviewed, and problems must follow the required structure.
// Runs in Velite's `prepare` hook (see velite.config.ts); any error fails the build.

type Status = "draft" | "in-review" | "published";

interface ItemData {
  id: string;
  category: string;
  status: Status;
  prerequisites: string[];
  related: string[];
  concepts: string[];
  review?: { by: string; date: string };
}

interface TocEntry {
  title: string;
  items: TocEntry[];
}

interface CodingProblemData {
  id: string;
  status: Status;
  pattern: string;
  related: string[];
  review?: { by: string; date: string };
  leetcode?: { url: string };
  approaches: { id: "brute-force" | "better" | "optimal" }[];
  toc: TocEntry[];
}

// An entry in a pattern's problem list: a written problem's id, or a planned
// problem that hasn't been written yet.
export type PatternEntryData =
  string | { id: string; leetcode?: { url: string } };

export interface ContentData {
  lessons: (ItemData & { module: string })[];
  problems: (ItemData & { toc: TocEntry[] })[];
  concepts: { id: string; lesson?: string }[];
  paths: { id: string; groups: { items: string[] }[] }[];
  modules: { id: string; category: string; items: string[] }[];
  categories: { id: string; modules: string[]; problems: string[] }[];
  scenarios: Scenario[];
  codingProblems: CodingProblemData[];
  codingPatterns: { id: string; problems: PatternEntryData[] }[];
  codingTrack: { patterns: string[] };
}

// Top-level (h2) headings every problem must have, in this order.
export const requiredProblemSections = [
  "Problem statement & clarifying questions",
  "Functional & non-functional requirements",
  "Back-of-the-envelope estimates",
  "API design",
  "Data model",
  "High-level design",
  "Deep dives",
  "Bottlenecks & failure modes",
  "Trade-offs & alternatives considered",
  "Senior vs. staff: what a staff-level answer adds",
  "Follow-up questions",
  "45-minute interview timeline",
] as const;

// Sub-sections (h3) every approach section must have, in this order.
export const requiredApproachSubsections = [
  "Intuition",
  "Algorithm",
  "Code",
  "Complexity",
] as const;

// Top-level (h2) headings of a coding problem, in order. The approach
// sections come from its frontmatter, so "Better" appears only when declared.
export function requiredCodingSections(
  approaches: { id: ApproachId }[],
): string[] {
  return [
    "Problem statement",
    "Examples",
    "Constraints",
    "How to approach it",
    ...approaches.map((approach) => approachSectionTitles[approach.id]),
    "Worked example",
    "Edge cases & common mistakes",
    "Follow-up questions",
  ];
}

// Lesson ids become /<category>/<id>, so they can't shadow static routes.
export const reservedLessonIds = ["problems"] as const;

export function validateContent(data: ContentData): string[] {
  const errors: string[] = [];

  for (const lesson of data.lessons) {
    if ((reservedLessonIds as readonly string[]).includes(lesson.id)) {
      errors.push(
        `lesson "${lesson.id}": id is reserved for a route (/${lesson.category}/${lesson.id})`,
      );
    }
  }
  const items = [
    ...data.lessons.map((item) => ({ ...item, kind: "lesson" })),
    ...data.problems.map((item) => ({ ...item, kind: "problem" })),
  ];

  // Unique ids. Lessons and problems share one namespace because
  // prerequisites, related links, and paths refer to either by id.
  const checkUnique = (label: string, ids: string[]) => {
    const seen = new Set<string>();
    for (const id of ids) {
      if (seen.has(id)) errors.push(`Duplicate ${label} id "${id}"`);
      seen.add(id);
    }
  };
  // Coding problems join the namespace too: progress and bookmarks are keyed by
  // id. Planned problems reserve the id they'll have once written.
  checkUnique("lesson/problem", [
    ...items.map((item) => item.id),
    ...data.codingProblems.map((problem) => problem.id),
    ...data.codingPatterns.flatMap((pattern) =>
      pattern.problems.flatMap((entry) =>
        typeof entry === "string" ? [] : [entry.id],
      ),
    ),
  ]);
  checkUnique(
    "concept",
    data.concepts.map((concept) => concept.id),
  );
  checkUnique(
    "path",
    data.paths.map((path) => path.id),
  );
  checkUnique(
    "module",
    data.modules.map((mod) => mod.id),
  );
  checkUnique(
    "category",
    data.categories.map((category) => category.id),
  );

  const itemsById = new Map(items.map((item) => [item.id, item]));
  const lessonIds = new Set(data.lessons.map((lesson) => lesson.id));
  const problemIds = new Set(data.problems.map((problem) => problem.id));
  const conceptIds = new Set(data.concepts.map((concept) => concept.id));
  const modulesById = new Map(data.modules.map((mod) => [mod.id, mod]));
  const categoriesById = new Map(
    data.categories.map((category) => [category.id, category]),
  );

  for (const item of items) {
    const label = `${item.kind} "${item.id}"`;

    if (!categoriesById.has(item.category)) {
      errors.push(`${label}: category "${item.category}" has no category.yaml`);
    }
    for (const field of ["prerequisites", "related"] as const) {
      for (const ref of item[field]) {
        const target = itemsById.get(ref);
        if (!target) {
          errors.push(`${label}: ${field} entry "${ref}" does not exist`);
        } else if (
          item.status === "published" &&
          target.status !== "published"
        ) {
          // Unpublished items are left out of production, so this link would break.
          errors.push(
            `${label}: is published but its ${field} entry "${ref}" is not`,
          );
        }
      }
    }
    for (const ref of item.concepts) {
      if (!conceptIds.has(ref)) {
        errors.push(`${label}: concept "${ref}" does not exist`);
      }
    }
    if (item.status === "published" && !item.review) {
      errors.push(
        `${label}: is published but has no review block (review: { by, date })`,
      );
    }
  }

  // Every lesson belongs to exactly one module, and it's the one it names.
  for (const lesson of data.lessons) {
    const label = `lesson "${lesson.id}"`;
    const mod = modulesById.get(lesson.module);
    if (!mod) {
      errors.push(`${label}: module "${lesson.module}" does not exist`);
    } else if (!mod.items.includes(lesson.id)) {
      errors.push(
        `${label}: not listed in the items of module "${lesson.module}"`,
      );
    }
  }

  for (const mod of data.modules) {
    const label = `module "${mod.id}"`;
    for (const ref of mod.items) {
      if (!lessonIds.has(ref)) {
        errors.push(`${label}: item "${ref}" is not a lesson`);
      } else if (data.lessons.find((l) => l.id === ref)?.module !== mod.id) {
        errors.push(`${label}: item "${ref}" belongs to a different module`);
      }
    }
    const category = categoriesById.get(mod.category);
    if (!category) {
      errors.push(`${label}: category "${mod.category}" does not exist`);
    } else if (!category.modules.includes(mod.id)) {
      errors.push(
        `${label}: not listed in the modules of category "${mod.category}"`,
      );
    }
  }

  for (const category of data.categories) {
    const label = `category "${category.id}"`;
    for (const ref of category.modules) {
      if (modulesById.get(ref)?.category !== category.id) {
        errors.push(
          `${label}: module "${ref}" does not exist in this category`,
        );
      }
    }
    for (const ref of category.problems) {
      if (!problemIds.has(ref)) {
        errors.push(`${label}: problem "${ref}" does not exist`);
      }
    }
  }

  for (const problem of data.problems) {
    const categoryProblems = categoriesById.get(problem.category)?.problems;
    if (categoryProblems && !categoryProblems.includes(problem.id)) {
      errors.push(
        `problem "${problem.id}": not listed in the problems of category "${problem.category}"`,
      );
    }

    const headings = problem.toc.map((entry) => entry.title.trim());
    const expected: readonly string[] = requiredProblemSections;
    if (headings.join("\n") !== expected.join("\n")) {
      const missing = expected.filter((title) => !headings.includes(title));
      const extra = headings.filter((title) => !expected.includes(title));
      const details = [
        missing.length && `missing: ${missing.join("; ")}`,
        extra.length && `unexpected: ${extra.join("; ")}`,
        !missing.length && !extra.length && "sections are out of order",
      ].filter(Boolean);
      errors.push(
        `problem "${problem.id}": top-level sections must match the required list (${details.join(" | ")})`,
      );
    }
  }

  for (const concept of data.concepts) {
    if (concept.lesson && !lessonIds.has(concept.lesson)) {
      errors.push(
        `concept "${concept.id}": lesson "${concept.lesson}" does not exist`,
      );
    }
  }

  for (const path of data.paths) {
    for (const group of path.groups) {
      for (const ref of group.items) {
        if (!itemsById.has(ref)) {
          errors.push(`path "${path.id}": item "${ref}" does not exist`);
        }
      }
    }
  }

  checkUnique(
    "scenario",
    data.scenarios.map((scenario) => scenario.id),
  );
  for (const scenario of data.scenarios) {
    errors.push(...validateScenario(scenario));
  }

  errors.push(...validateCoding(data));
  errors.push(...findPrerequisiteCycles(items));
  return errors;
}

// Patterns are listed in track.yaml, problems in exactly one pattern (the one
// they name), and every problem follows the required section structure.
function validateCoding(data: ContentData): string[] {
  const errors: string[] = [];
  const problemsById = new Map(data.codingProblems.map((p) => [p.id, p]));
  const patternsById = new Map(data.codingPatterns.map((p) => [p.id, p]));

  const seenPatterns = new Set<string>();
  for (const pattern of data.codingPatterns) {
    if (seenPatterns.has(pattern.id)) {
      errors.push(`Duplicate coding pattern id "${pattern.id}"`);
    }
    seenPatterns.add(pattern.id);
    if (!data.codingTrack.patterns.includes(pattern.id)) {
      errors.push(
        `coding pattern "${pattern.id}": not listed in coding/track.yaml`,
      );
    }
    for (const ref of pattern.problems) {
      if (typeof ref !== "string") continue;
      const problem = problemsById.get(ref);
      if (!problem) {
        errors.push(
          `coding pattern "${pattern.id}": problem "${ref}" does not exist`,
        );
      } else if (problem.pattern !== pattern.id) {
        errors.push(
          `coding pattern "${pattern.id}": problem "${ref}" belongs to pattern "${problem.pattern}"`,
        );
      }
    }
  }
  for (const ref of data.codingTrack.patterns) {
    if (!patternsById.has(ref)) {
      errors.push(`coding/track.yaml: pattern "${ref}" does not exist`);
    }
  }

  // Each LeetCode problem appears once, written or planned, so the track
  // never repeats a problem.
  const leetcodeOwners = new Map<string, string>();
  const claimLeetcode = (id: string, url: string | undefined) => {
    if (!url) return;
    const owner = leetcodeOwners.get(url);
    if (owner) {
      errors.push(
        `coding problem "${id}": LeetCode link ${url} is already used by "${owner}"`,
      );
    } else {
      leetcodeOwners.set(url, id);
    }
  };
  for (const problem of data.codingProblems) {
    claimLeetcode(problem.id, problem.leetcode?.url);
  }
  for (const pattern of data.codingPatterns) {
    for (const entry of pattern.problems) {
      if (typeof entry !== "string")
        claimLeetcode(entry.id, entry.leetcode?.url);
    }
  }

  for (const problem of data.codingProblems) {
    const label = `coding problem "${problem.id}"`;
    const pattern = patternsById.get(problem.pattern);
    if (!pattern) {
      errors.push(`${label}: pattern "${problem.pattern}" does not exist`);
    } else if (!pattern.problems.includes(problem.id)) {
      errors.push(
        `${label}: not listed in the problems of pattern "${problem.pattern}"`,
      );
    }

    for (const ref of problem.related) {
      const target = problemsById.get(ref);
      if (!target) {
        errors.push(`${label}: related entry "${ref}" is not a coding problem`);
      } else if (
        problem.status === "published" &&
        target.status !== "published"
      ) {
        errors.push(
          `${label}: is published but its related entry "${ref}" is not`,
        );
      }
    }
    if (problem.status === "published" && !problem.review) {
      errors.push(
        `${label}: is published but has no review block (review: { by, date })`,
      );
    }

    const expected = requiredCodingSections(problem.approaches);
    const headings = problem.toc.map((entry) => entry.title.trim());
    if (headings.join("\n") !== expected.join("\n")) {
      const missing = expected.filter((title) => !headings.includes(title));
      const extra = headings.filter((title) => !expected.includes(title));
      const details = [
        missing.length && `missing: ${missing.join("; ")}`,
        extra.length && `unexpected: ${extra.join("; ")}`,
        !missing.length && !extra.length && "sections are out of order",
      ].filter(Boolean);
      errors.push(
        `${label}: top-level sections must match the required list (${details.join(" | ")})`,
      );
    }

    const approachTitles = new Set<string>(
      problem.approaches.map((approach) => approachSectionTitles[approach.id]),
    );
    for (const entry of problem.toc) {
      if (!approachTitles.has(entry.title.trim())) continue;
      const subsections = entry.items.map((child) => child.title.trim());
      if (subsections.join("\n") !== requiredApproachSubsections.join("\n")) {
        errors.push(
          `${label}: "${entry.title}" must have the sub-sections ${requiredApproachSubsections.join(", ")} (found: ${subsections.join(", ") || "none"})`,
        );
      }
    }
  }
  return errors;
}

// Depth-first search; reports each cycle once, e.g. "a → b → a".
function findPrerequisiteCycles(
  items: { id: string; prerequisites: string[] }[],
): string[] {
  const graph = new Map(items.map((item) => [item.id, item.prerequisites]));
  const state = new Map<string, "visiting" | "done">();
  const stack: string[] = [];
  const cycles: string[] = [];

  const visit = (id: string) => {
    state.set(id, "visiting");
    stack.push(id);
    for (const next of graph.get(id) ?? []) {
      if (!graph.has(next)) continue; // Missing ids are reported elsewhere.
      if (state.get(next) === "visiting") {
        const cycle = [...stack.slice(stack.indexOf(next)), next];
        cycles.push(`Prerequisite cycle: ${cycle.join(" → ")}`);
      } else if (!state.has(next)) {
        visit(next);
      }
    }
    stack.pop();
    state.set(id, "done");
  };

  for (const id of graph.keys()) {
    if (!state.has(id)) visit(id);
  }
  return cycles;
}
