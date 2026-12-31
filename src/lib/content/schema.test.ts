import { describe, expect, it } from "vitest";

import {
  categorySchema,
  codingPatternSchema,
  codingProblemFrontmatter,
  conceptFrontmatter,
  lessonFrontmatter,
  moduleSchema,
  pathSchema,
  problemFrontmatter,
  scenarioSchema,
} from "@/lib/content/schema";

const validLesson = {
  id: "load-balancing",
  title: "Load Balancing",
  summary: "How to spread traffic across servers.",
  category: "system-design",
  module: "foundations",
  type: "lesson",
  kind: "building-block",
  difficulty: "foundational",
  seniority: ["senior", "staff"],
  status: "draft",
  authors: ["akshay"],
  updated: "2026-10-23",
};

// Structural type so the helper accepts any of the schemas under test.
type Schema = {
  safeParse(
    input: unknown,
  ):
    | { success: true }
    | { success: false; error: { issues: { path: (string | number)[] }[] } };
};

function issuePaths(schema: Schema, input: unknown): string[] {
  const result = schema.safeParse(input);
  return result.success
    ? []
    : result.error.issues.map((issue) => issue.path.join("."));
}

describe("lessonFrontmatter", () => {
  it("accepts a valid lesson and defaults the optional lists", () => {
    const lesson = lessonFrontmatter.parse(validLesson);
    expect(lesson.prerequisites).toEqual([]);
    expect(lesson.related).toEqual([]);
    expect(lesson.concepts).toEqual([]);
    expect(lesson.tags).toEqual([]);
  });

  it("accepts an optional review block", () => {
    const reviewed = {
      ...validLesson,
      review: { by: "akshay", date: "2026-10-23" },
    };
    expect(lessonFrontmatter.safeParse(reviewed).success).toBe(true);
  });

  it.each(["id", "title", "summary", "module", "kind", "updated"])(
    "requires %s",
    (field) => {
      const lesson: Record<string, unknown> = { ...validLesson };
      delete lesson[field];
      expect(issuePaths(lessonFrontmatter, lesson)).toContain(field);
    },
  );

  it.each([
    ["id", "Load_Balancing"],
    ["module", "Foundations"],
    ["category", "frontend"],
    ["kind", "tutorial"],
    ["difficulty", "easy"],
    ["status", "done"],
    ["type", "problem"],
    ["updated", "23/10/2026"],
  ])("rejects an invalid %s (%s)", (field, value) => {
    expect(
      issuePaths(lessonFrontmatter, { ...validLesson, [field]: value }),
    ).toContain(field);
  });

  it("rejects an empty seniority list", () => {
    expect(
      issuePaths(lessonFrontmatter, { ...validLesson, seniority: [] }),
    ).toContain("seniority");
  });

  it("rejects non-slug references", () => {
    expect(
      issuePaths(lessonFrontmatter, {
        ...validLesson,
        prerequisites: ["Consistent Hashing"],
      }),
    ).toContain("prerequisites.0");
  });

  // Catches typos such as "prerequisite" that would otherwise be dropped.
  it("rejects unknown fields", () => {
    const result = lessonFrontmatter.safeParse({
      ...validLesson,
      prerequisite: ["replication"],
    });
    expect(result.success).toBe(false);
  });
});

const validProblem = {
  id: "url-shortener",
  title: "Design a URL Shortener",
  summary: "Design a service that creates short links.",
  category: "system-design",
  type: "problem",
  difficulty: "foundational",
  seniority: ["senior"],
  estimatedInterviewTime: 45,
  focusAreas: ["hashing", "caching"],
  status: "draft",
  authors: ["akshay"],
  updated: "2026-10-23",
};

describe("problemFrontmatter", () => {
  it("accepts a valid problem and defaults companies", () => {
    expect(problemFrontmatter.parse(validProblem).companies).toEqual([]);
  });

  it("does not take a module (problems are listed on the category)", () => {
    expect(
      problemFrontmatter.safeParse({ ...validProblem, module: "foundations" })
        .success,
    ).toBe(false);
  });

  it.each([
    ["estimatedInterviewTime", 10],
    ["estimatedInterviewTime", 45.5],
    ["focusAreas", []],
    ["type", "lesson"],
  ])("rejects an invalid %s (%j)", (field, value) => {
    expect(
      issuePaths(problemFrontmatter, { ...validProblem, [field]: value }),
    ).toContain(field);
  });
});

const validConcept = {
  id: "health-check",
  term: "Health check",
  definition: "A periodic probe that decides whether a server gets traffic.",
};

describe("conceptFrontmatter", () => {
  it("accepts a concept without a lesson and defaults aliases", () => {
    const concept = conceptFrontmatter.parse(validConcept);
    expect(concept.aliases).toEqual([]);
    expect(concept.lesson).toBeUndefined();
  });

  it.each([
    ["definition", ""],
    ["definition", "x".repeat(401)],
    ["lesson", "Load Balancing"],
  ])("rejects an invalid %s", (field, value) => {
    expect(
      issuePaths(conceptFrontmatter, { ...validConcept, [field]: value }),
    ).toContain(field);
  });
});

const validPath = {
  id: "staff-loop-4-weeks",
  title: "Staff loop in 4 weeks",
  audience: "Staff candidates",
  description: "A focused journey.",
  groups: [{ title: "Week 1", items: ["load-balancing"] }],
};

describe("pathSchema", () => {
  it("accepts a valid path", () => {
    expect(pathSchema.safeParse(validPath).success).toBe(true);
  });

  it("requires at least one group, each with at least one item", () => {
    expect(issuePaths(pathSchema, { ...validPath, groups: [] })).toContain(
      "groups",
    );
    expect(
      issuePaths(pathSchema, {
        ...validPath,
        groups: [{ title: "Week 1", items: [] }],
      }),
    ).toContain("groups.0.items");
  });
});

describe("moduleSchema", () => {
  const validModule = {
    id: "foundations",
    category: "system-design",
    title: "Foundations",
    summary: "The building blocks.",
    items: ["load-balancing"],
  };

  it("accepts a valid module", () => {
    expect(moduleSchema.safeParse(validModule).success).toBe(true);
  });

  it("requires at least one item", () => {
    expect(issuePaths(moduleSchema, { ...validModule, items: [] })).toContain(
      "items",
    );
  });
});

describe("categorySchema", () => {
  const validCategory = {
    id: "system-design",
    title: "System Design",
    summary: "Design scalable systems.",
    modules: ["foundations"],
  };

  it("accepts a valid category and defaults problems", () => {
    expect(categorySchema.parse(validCategory).problems).toEqual([]);
  });

  it("only allows known categories", () => {
    expect(
      issuePaths(categorySchema, { ...validCategory, id: "dsa" }),
    ).toContain("id");
  });
});

describe("scenarioSchema", () => {
  const validScenario = {
    id: "lb",
    title: "Load balancer",
    nodes: [
      { id: "client", label: "Client", type: "client", at: [0, 0] },
      { id: "lb", label: "LB", type: "service", at: [1, 0] },
    ],
    edges: [["client", "lb"]],
    steps: [
      { action: "request", from: "client", to: "lb", narration: "Send" },
      { action: "fail", node: "lb", narration: "LB fails" },
    ],
  };

  it("accepts a valid scenario", () => {
    expect(scenarioSchema.safeParse(validScenario).success).toBe(true);
  });

  it.each([
    ["an unknown action", { action: "explode", node: "lb", narration: "x" }],
    [
      "a traffic step without `to`",
      { action: "request", from: "client", narration: "x" },
    ],
    ["a node step with `from`", { action: "fail", from: "lb", narration: "x" }],
  ])("rejects %s", (_, step) => {
    expect(
      scenarioSchema.safeParse({ ...validScenario, steps: [step] }).success,
    ).toBe(false);
  });

  it("rejects an unknown node type and off-grid positions", () => {
    const nodes = [
      { id: "client", label: "Client", type: "browser", at: [0, 0] },
      { id: "lb", label: "LB", type: "service", at: [9, 0] },
    ];
    expect(issuePaths(scenarioSchema, { ...validScenario, nodes })).toEqual(
      expect.arrayContaining(["nodes.0.type", "nodes.1.at.0"]),
    );
  });
});

const validCodingProblem = {
  id: "two-sum",
  type: "coding-problem",
  title: "Two Sum",
  summary: "Find two numbers that add up to a target.",
  difficulty: "easy",
  pattern: "hashing",
  leetcode: { number: 1, url: "https://leetcode.com/problems/two-sum/" },
  approaches: [
    {
      id: "brute-force",
      name: "Check every pair",
      time: "O(n²)",
      space: "O(1)",
    },
    { id: "optimal", name: "One-pass hash map", time: "O(n)", space: "O(n)" },
  ],
  status: "draft",
  authors: ["akshay"],
  updated: "2026-12-31",
};

describe("codingProblemFrontmatter", () => {
  it("accepts a valid problem and defaults tags and related", () => {
    const problem = codingProblemFrontmatter.parse(validCodingProblem);
    expect(problem.tags).toEqual([]);
    expect(problem.related).toEqual([]);
  });

  it("accepts brute force, better, and optimal in order", () => {
    const [bruteForce, optimal] = validCodingProblem.approaches;
    const better = {
      id: "better",
      name: "Sort",
      time: "O(n log n)",
      space: "O(n)",
    };
    expect(
      codingProblemFrontmatter.safeParse({
        ...validCodingProblem,
        approaches: [bruteForce, better, optimal],
      }).success,
    ).toBe(true);
  });

  it("accepts a single solution for problems with one sensible approach", () => {
    const [, optimal] = validCodingProblem.approaches;
    expect(
      codingProblemFrontmatter.safeParse({
        ...validCodingProblem,
        approaches: [{ ...optimal, id: "solution" }],
      }).success,
    ).toBe(true);
  });

  it("rejects approaches out of order or without an optimal one", () => {
    const [bruteForce, optimal] = validCodingProblem.approaches;
    const solution = { ...optimal, id: "solution" };
    for (const approaches of [
      [optimal, bruteForce],
      [bruteForce],
      [optimal],
      [bruteForce, bruteForce],
      [bruteForce, solution],
      [solution, solution],
    ]) {
      expect(
        issuePaths(codingProblemFrontmatter, {
          ...validCodingProblem,
          approaches,
        }),
      ).toContain("approaches");
    }
  });

  it("rejects malformed complexity and LeetCode links", () => {
    const [bruteForce, optimal] = validCodingProblem.approaches;
    expect(
      issuePaths(codingProblemFrontmatter, {
        ...validCodingProblem,
        leetcode: { number: 1, url: "https://example.com/two-sum" },
        approaches: [{ ...bruteForce, time: "n squared" }, optimal],
      }),
    ).toEqual(["leetcode.url", "approaches.0.time"]);
  });
});

describe("codingPatternSchema", () => {
  it("accepts a pattern and defaults its problems", () => {
    const pattern = codingPatternSchema.parse({
      id: "hashing",
      title: "Hashing",
      summary: "Trade memory for constant-time lookups.",
    });
    expect(pattern.problems).toEqual([]);
  });

  it("accepts written ids and planned entries in one list", () => {
    const problems = [
      "two-sum",
      {
        id: "rotate-array",
        title: "Rotate Array",
        difficulty: "medium",
        leetcode: {
          number: 189,
          url: "https://leetcode.com/problems/rotate-array/",
        },
      },
      {
        id: "count-digits",
        title: "Count the digits of a number",
        difficulty: "easy",
      },
    ];
    const pattern = codingPatternSchema.parse({
      id: "arrays",
      title: "Arrays",
      summary: "S.",
      problems,
    });
    expect(pattern.problems).toEqual(problems);
  });

  it("rejects planned entries with unknown fields or bad difficulty", () => {
    expect(
      codingPatternSchema.safeParse({
        id: "arrays",
        title: "Arrays",
        summary: "S.",
        problems: [{ id: "x", title: "X", difficulty: "trivial" }],
      }).success,
    ).toBe(false);
  });
});

describe("codingProblemFrontmatter leetcode link", () => {
  it("is optional and can be marked premium", () => {
    const { leetcode, ...withoutLink } = validCodingProblem;
    expect(codingProblemFrontmatter.safeParse(withoutLink).success).toBe(true);
    expect(
      codingProblemFrontmatter.parse({
        ...validCodingProblem,
        leetcode: { ...leetcode, premium: true },
      }).leetcode?.premium,
    ).toBe(true);
  });
});
