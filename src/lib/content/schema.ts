import { s } from "velite";

import { approachIds, codingDifficulties } from "./coding";

export { approachIds, codeLanguages, codingDifficulties } from "./coding";

// Frontmatter schemas from docs/content-model.md. Kept free of Velite's
// context-dependent helpers (s.mdx, s.toc, …) so they can be unit tested;
// velite.config.ts adds the computed fields.

export const categories = ["system-design"] as const;
export const difficulties = [
  "foundational",
  "intermediate",
  "advanced",
] as const;
export const seniorities = ["senior", "staff"] as const;
export const statuses = ["draft", "in-review", "published"] as const;
export const lessonKinds = ["concept", "building-block", "pattern"] as const;

// Lowercase words separated by single hyphens, e.g. "consistent-hashing".
const slug = s
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Must be a lowercase kebab-case slug");

const slugList = s.array(slug).default([]);

const isoDate = s
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Must be a date in YYYY-MM-DD format");

const title = s.string().min(1).max(120);
const summary = s.string().min(1).max(200);

// Fields shared by every content item (lessons, problems, future types).
export const baseFrontmatter = s
  .object({
    id: slug,
    title,
    summary,
    category: s.enum(categories),
    difficulty: s.enum(difficulties),
    seniority: s.array(s.enum(seniorities)).min(1),
    prerequisites: slugList,
    related: slugList,
    concepts: slugList,
    tags: slugList,
    status: s.enum(statuses),
    authors: s.array(s.string().min(1)).min(1),
    review: s.object({ by: s.string().min(1), date: isoDate }).optional(),
    updated: isoDate,
  })
  .strict();

// Lessons belong to a module; problems are listed directly on the category.
export const lessonFrontmatter = baseFrontmatter.extend({
  type: s.literal("lesson"),
  module: slug,
  kind: s.enum(lessonKinds),
});

export const problemFrontmatter = baseFrontmatter.extend({
  type: s.literal("problem"),
  companies: slugList,
  estimatedInterviewTime: s.number().int().min(15).max(90),
  focusAreas: s.array(slug).min(1),
});

export const conceptFrontmatter = s
  .object({
    id: slug,
    term: s.string().min(1).max(80),
    aliases: s.array(s.string().min(1)).default([]),
    definition: s.string().min(1).max(400),
    lesson: slug.optional(),
  })
  .strict();

export const pathSchema = s
  .object({
    id: slug,
    title,
    audience: s.string().min(1).max(200),
    description: s.string().min(1).max(400),
    groups: s
      .array(s.object({ title, items: s.array(slug).min(1) }).strict())
      .min(1),
  })
  .strict();

// A module owns the order of its lessons.
export const moduleSchema = s
  .object({
    id: slug,
    category: s.enum(categories),
    title,
    summary,
    items: s.array(slug).min(1),
  })
  .strict();

// A category owns the order of its modules and problems.
export const categorySchema = s
  .object({
    id: s.enum(categories),
    title,
    summary,
    modules: s.array(slug).min(1),
    problems: slugList,
  })
  .strict();

// Coding track (content/coding/). Coding problems are LeetCode-style problems
// grouped by pattern; each one ships tested C++ and Python solutions for up to
// three approaches. See docs/content-model.md.

// Big-O expression shown in complexity badges, e.g. "O(n log n)".
const bigO = s.string().regex(/^O\(.+\)$/, 'Must look like "O(…)"');

export const approachSchema = s
  .object({
    id: s.enum(approachIds),
    // Short name of the technique, e.g. "One-pass hash map".
    name: s.string().min(1).max(60),
    time: bigO,
    space: bigO,
  })
  .strict();

// Link to the problem on LeetCode. `premium` marks problems that need a
// LeetCode Premium subscription to open.
const leetcodeLink = s
  .object({
    number: s.number().int().positive(),
    url: s
      .string()
      .regex(
        /^https:\/\/leetcode\.com\/problems\/[a-z0-9-]+\/$/,
        "Must be https://leetcode.com/problems/<slug>/",
      ),
    premium: s.boolean().optional(),
  })
  .strict();

export const codingProblemFrontmatter = s
  .object({
    id: slug,
    type: s.literal("coding-problem"),
    title,
    summary,
    difficulty: s.enum(codingDifficulties),
    // Primary pattern; the problem is listed under it on the Coding hub.
    pattern: slug,
    tags: slugList,
    // Omitted for problems that aren't on LeetCode.
    leetcode: leetcodeLink.optional(),
    approaches: s
      .array(approachSchema)
      .min(1)
      .max(3)
      .refine(
        (list) =>
          (list.length === 1 && list[0].id === "solution") ||
          (list.length >= 2 &&
            list[0].id === "brute-force" &&
            list[list.length - 1].id === "optimal" &&
            (list.length === 2 || list[1].id === "better")),
        "Approaches must be brute-force, optional better, then optimal, or a single solution",
      ),
    related: slugList,
    status: s.enum(statuses),
    authors: s.array(s.string().min(1)).min(1),
    review: s.object({ by: s.string().min(1), date: isoDate }).optional(),
    updated: isoDate,
  })
  .strict();

// A problem that is planned but not written yet. The Coding hub lists it as
// "Coming soon"; once written, replace the entry with the problem's id.
export const plannedCodingProblemSchema = s
  .object({
    id: slug,
    title,
    difficulty: s.enum(codingDifficulties),
    leetcode: leetcodeLink.optional(),
  })
  .strict();

// A pattern owns the order of its problems: ids of written problems and
// planned entries, mixed in the order learners should solve them.
export const codingPatternSchema = s
  .object({
    id: slug,
    title,
    summary,
    problems: s.array(s.union([slug, plannedCodingProblemSchema])).default([]),
  })
  .strict();

// content/coding/track.yaml owns the order of patterns.
export const codingTrackSchema = s
  .object({
    title,
    summary,
    patterns: slugList,
  })
  .strict();

// Diagram metadata (content/diagrams/<id>/meta.yaml). velite.config.ts adds
// the light and dark SVG files, which it copies to public/static.
export const diagramMeta = s
  .object({
    id: slug,
    alt: s.string().min(10).max(400),
    caption: s.string().max(300).optional(),
  })
  .strict();

// Animated scenarios (content/scenarios/<id>.yaml): authors describe nodes on a
// grid and a list of steps; src/lib/scenarios/engine.ts compiles them to frames.
export const scenarioNodeTypes = [
  "client",
  "service",
  "database",
  "cache",
  "queue",
  "external",
] as const;

const gridCoordinate = s.number().int().min(0).max(7);
const narration = s.string().min(1).max(280);

const scenarioStep = s.discriminatedUnion("action", [
  // A request or response travels along an edge.
  s
    .object({
      action: s.enum(["request", "response"]),
      from: slug,
      to: slug,
      narration,
    })
    .strict(),
  // A node fails, recovers, or is highlighted without traffic.
  s
    .object({
      action: s.enum(["fail", "recover", "highlight"]),
      node: slug,
      narration,
    })
    .strict(),
]);

export const scenarioSchema = s
  .object({
    id: slug,
    title,
    nodes: s
      .array(
        s
          .object({
            id: slug,
            label: s.string().min(1).max(40),
            type: s.enum(scenarioNodeTypes),
            at: s.tuple([gridCoordinate, gridCoordinate]),
          })
          .strict(),
      )
      .min(2),
    edges: s.array(s.tuple([slug, slug])).min(1),
    steps: s.array(scenarioStep).min(1),
  })
  .strict();
