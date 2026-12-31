import { describe, expect, it } from "vitest";

import { type ApproachId, approachSectionTitles } from "@/lib/content/coding";
import {
  type ContentData,
  requiredApproachSubsections,
  requiredCodingSections,
  requiredProblemSections,
  validateContent,
} from "@/lib/content/validate";

const item = {
  category: "system-design",
  status: "draft" as const,
  prerequisites: [],
  related: [],
  concepts: [],
};

const approaches = [{ id: "brute-force" as const }, { id: "optimal" as const }];

// A coding problem TOC with the required sections and sub-sections.
function codingToc(list: { id: ApproachId }[]) {
  const approachTitles: string[] = Object.values(approachSectionTitles);
  return requiredCodingSections(list).map((title) => ({
    title,
    items: approachTitles.includes(title)
      ? requiredApproachSubsections.map((child) => ({
          title: child,
          items: [],
        }))
      : [],
  }));
}

// A small, fully consistent content set; each test breaks one thing.
function validData(): ContentData {
  return {
    lessons: [
      { ...item, id: "replication", module: "data" },
      {
        ...item,
        id: "sharding",
        module: "data",
        prerequisites: ["replication"],
        concepts: ["hotspot"],
      },
    ],
    problems: [
      {
        ...item,
        id: "url-shortener",
        related: ["sharding"],
        toc: requiredProblemSections.map((title) => ({ title, items: [] })),
      },
    ],
    concepts: [{ id: "hotspot", lesson: "sharding" }],
    paths: [
      { id: "staff", groups: [{ items: ["sharding", "url-shortener"] }] },
    ],
    modules: [
      {
        id: "data",
        category: "system-design",
        items: ["replication", "sharding"],
      },
    ],
    categories: [
      { id: "system-design", modules: ["data"], problems: ["url-shortener"] },
    ],
    scenarios: [
      {
        id: "lb",
        title: "LB",
        nodes: [
          { id: "client", label: "Client", type: "client", at: [0, 0] },
          { id: "lb", label: "LB", type: "service", at: [1, 0] },
        ],
        edges: [["client", "lb"]],
        steps: [
          { action: "request", from: "client", to: "lb", narration: "x" },
        ],
      },
    ],
    codingProblems: [
      {
        id: "two-sum",
        status: "draft",
        pattern: "hashing",
        related: ["three-sum"],
        approaches,
        toc: codingToc(approaches),
      },
      {
        id: "three-sum",
        status: "draft",
        pattern: "hashing",
        related: [],
        approaches,
        toc: codingToc(approaches),
      },
    ],
    codingPatterns: [{ id: "hashing", problems: ["two-sum", "three-sum"] }],
    codingTrack: { patterns: ["hashing"] },
  };
}

describe("validateContent", () => {
  it("accepts consistent content", () => {
    expect(validateContent(validData())).toEqual([]);
  });

  it("rejects lesson ids reserved for routes", () => {
    const data = validData();
    data.lessons[0].id = "problems";
    data.modules[0].items[0] = "problems";
    data.lessons[1].prerequisites = ["problems"];
    expect(validateContent(data)).toContain(
      'lesson "problems": id is reserved for a route (/system-design/problems)',
    );
  });

  describe("unique ids", () => {
    it("rejects a lesson and a problem sharing an id", () => {
      const data = validData();
      data.problems[0].id = "sharding";
      expect(validateContent(data)).toContain(
        'Duplicate lesson/problem id "sharding"',
      );
    });

    it("rejects duplicate concept ids", () => {
      const data = validData();
      data.concepts.push({ id: "hotspot" });
      expect(validateContent(data)).toContain('Duplicate concept id "hotspot"');
    });
  });

  describe("references", () => {
    it.each([
      [
        "prerequisites",
        (d: ContentData) => d.lessons[1].prerequisites.push("caching"),
        'lesson "sharding": prerequisites entry "caching" does not exist',
      ],
      [
        "related",
        (d: ContentData) => d.problems[0].related.push("rate-limiter"),
        'problem "url-shortener": related entry "rate-limiter" does not exist',
      ],
      [
        "concepts",
        (d: ContentData) => d.lessons[1].concepts.push("quorum"),
        'lesson "sharding": concept "quorum" does not exist',
      ],
      [
        "concept lesson",
        (d: ContentData) => (d.concepts[0].lesson = "caching"),
        'concept "hotspot": lesson "caching" does not exist',
      ],
      [
        "path items",
        (d: ContentData) => d.paths[0].groups[0].items.push("caching"),
        'path "staff": item "caching" does not exist',
      ],
      [
        "category problems",
        (d: ContentData) => d.categories[0].problems.push("chat"),
        'category "system-design": problem "chat" does not exist',
      ],
      [
        "category modules",
        (d: ContentData) => d.categories[0].modules.push("caching"),
        'category "system-design": module "caching" does not exist in this category',
      ],
      [
        "module items",
        (d: ContentData) => d.modules[0].items.push("url-shortener"),
        'module "data": item "url-shortener" is not a lesson',
      ],
      [
        "item category",
        (d: ContentData) => (d.lessons[0].category = "lld"),
        'lesson "replication": category "lld" has no category.yaml',
      ],
    ])("reports a missing %s target", (_, breakData, message) => {
      const data = validData();
      breakData(data);
      expect(validateContent(data)).toContain(message);
    });
  });

  describe("module and category membership", () => {
    it("requires a lesson's module to list it", () => {
      const data = validData();
      data.modules[0].items = ["replication"];
      expect(validateContent(data)).toContain(
        'lesson "sharding": not listed in the items of module "data"',
      );
    });

    it("rejects a lesson listed under a module it doesn't name", () => {
      const data = validData();
      data.modules.push({
        id: "storage",
        category: "system-design",
        items: ["sharding"],
      });
      data.categories[0].modules.push("storage");
      expect(validateContent(data)).toContain(
        'module "storage": item "sharding" belongs to a different module',
      );
    });

    it("requires a module to be listed on its category", () => {
      const data = validData();
      data.categories[0].modules = [];
      expect(validateContent(data)).toContain(
        'module "data": not listed in the modules of category "system-design"',
      );
    });

    it("requires a problem to be listed on its category", () => {
      const data = validData();
      data.categories[0].problems = [];
      expect(validateContent(data)).toContain(
        'problem "url-shortener": not listed in the problems of category "system-design"',
      );
    });
  });

  it("includes scenario errors", () => {
    const data = validData();
    data.scenarios[0].edges = [];
    expect(validateContent(data)).toContain(
      'scenario "lb" step 1: no edge between "client" and "lb"',
    );
  });

  describe("prerequisite cycles", () => {
    it("detects a direct cycle", () => {
      const data = validData();
      data.lessons[0].prerequisites = ["sharding"];
      expect(validateContent(data)).toContain(
        "Prerequisite cycle: replication → sharding → replication",
      );
    });

    it("detects a self-reference", () => {
      const data = validData();
      data.lessons[0].prerequisites = ["replication"];
      expect(validateContent(data)).toContain(
        "Prerequisite cycle: replication → replication",
      );
    });

    it("detects a longer cycle across lessons and problems", () => {
      const data = validData();
      data.problems[0].prerequisites = ["sharding"];
      data.lessons[0].prerequisites = ["url-shortener"];
      expect(validateContent(data)).toContain(
        "Prerequisite cycle: replication → url-shortener → sharding → replication",
      );
    });
  });

  describe("review gate", () => {
    it("requires published items to have a review block", () => {
      const data = validData();
      data.lessons[0].status = "published";
      expect(validateContent(data)).toContain(
        'lesson "replication": is published but has no review block (review: { by, date })',
      );
    });

    it("accepts a reviewed published item", () => {
      const data = validData();
      data.lessons[0].status = "published";
      data.lessons[0].review = { by: "akshay", date: "2026-10-23" };
      expect(validateContent(data)).toEqual([]);
    });

    it("rejects a published item that links to an unpublished one", () => {
      const data = validData();
      data.lessons[1].status = "published";
      data.lessons[1].review = { by: "akshay", date: "2026-10-23" };
      expect(validateContent(data)).toContain(
        'lesson "sharding": is published but its prerequisites entry "replication" is not',
      );
    });
  });

  describe("problem sections", () => {
    it("reports missing sections", () => {
      const data = validData();
      data.problems[0].toc = data.problems[0].toc.filter(
        (entry) => entry.title !== "Data model",
      );
      expect(validateContent(data)).toContain(
        'problem "url-shortener": top-level sections must match the required list (missing: Data model)',
      );
    });

    it("reports unexpected sections", () => {
      const data = validData();
      data.problems[0].toc.push({ title: "Bonus", items: [] });
      expect(validateContent(data)).toContain(
        'problem "url-shortener": top-level sections must match the required list (unexpected: Bonus)',
      );
    });

    it("reports sections in the wrong order", () => {
      const data = validData();
      data.problems[0].toc.reverse();
      expect(validateContent(data)).toContain(
        'problem "url-shortener": top-level sections must match the required list (sections are out of order)',
      );
    });
  });
  describe("coding problems", () => {
    it("reports problems missing from their pattern and unknown patterns", () => {
      const data = validData();
      data.codingPatterns[0].problems = ["two-sum"];
      data.codingProblems[0].pattern = "graphs";
      expect(validateContent(data)).toEqual(
        expect.arrayContaining([
          'coding problem "two-sum": pattern "graphs" does not exist',
          'coding pattern "hashing": problem "two-sum" belongs to pattern "graphs"',
          'coding problem "three-sum": not listed in the problems of pattern "hashing"',
        ]),
      );
    });

    it("requires patterns to be listed in the track and to exist", () => {
      const data = validData();
      data.codingTrack.patterns = ["graphs"];
      expect(validateContent(data)).toEqual([
        'coding pattern "hashing": not listed in coding/track.yaml',
        'coding/track.yaml: pattern "graphs" does not exist',
      ]);
    });

    it("shares the id namespace with lessons and problems", () => {
      const data = validData();
      data.codingProblems[1].id = "replication";
      data.codingPatterns[0].problems[1] = "replication";
      data.codingProblems[0].related = [];
      expect(validateContent(data)).toContain(
        'Duplicate lesson/problem id "replication"',
      );
    });

    it("accepts planned problems mixed in with written ones", () => {
      const data = validData();
      data.codingProblems[0].leetcode = {
        url: "https://leetcode.com/problems/two-sum/",
      };
      data.codingPatterns[0].problems.push(
        {
          id: "group-anagrams",
          leetcode: { url: "https://leetcode.com/problems/group-anagrams/" },
        },
        { id: "most-frequent-element" },
      );
      expect(validateContent(data)).toEqual([]);
    });

    it("reserves planned ids in the shared namespace", () => {
      const data = validData();
      data.codingPatterns[0].problems.push(
        { id: "two-sum" },
        { id: "sharding" },
      );
      expect(validateContent(data)).toEqual([
        'Duplicate lesson/problem id "two-sum"',
        'Duplicate lesson/problem id "sharding"',
      ]);
    });

    it("allows each LeetCode problem only once, written or planned", () => {
      const data = validData();
      const url = "https://leetcode.com/problems/two-sum/";
      data.codingProblems[0].leetcode = { url };
      data.codingPatterns[0].problems.push({
        id: "two-sum-again",
        leetcode: { url },
      });
      expect(validateContent(data)).toEqual([
        `coding problem "two-sum-again": LeetCode link ${url} is already used by "two-sum"`,
      ]);
    });

    it("requires related entries to be coding problems", () => {
      const data = validData();
      data.codingProblems[0].related = ["sharding"];
      expect(validateContent(data)).toEqual([
        'coding problem "two-sum": related entry "sharding" is not a coding problem',
      ]);
    });

    it("requires a single Solution section for single-approach problems", () => {
      const data = validData();
      const single = [{ id: "solution" as const }];
      data.codingProblems[0].approaches = single;
      data.codingProblems[0].toc = codingToc(single);
      expect(validateContent(data)).toEqual([]);
      data.codingProblems[0].toc = codingToc(approaches);
      expect(validateContent(data)[0]).toMatch(
        /coding problem "two-sum": top-level sections must match the required list \(missing: Solution/,
      );
    });

    it("requires a Better section only when the approach is declared", () => {
      const data = validData();
      data.codingProblems[0].approaches = [
        { id: "brute-force" },
        { id: "better" },
        { id: "optimal" },
      ];
      expect(validateContent(data)).toEqual([
        'coding problem "two-sum": top-level sections must match the required list (missing: Better)',
      ]);
    });

    it("requires each approach to have the standard sub-sections", () => {
      const data = validData();
      data.codingProblems[0].toc[5].items = [{ title: "Code", items: [] }];
      expect(validateContent(data)).toEqual([
        'coding problem "two-sum": "Optimal" must have the sub-sections Intuition, Algorithm, Code, Complexity (found: Code)',
      ]);
    });
  });
});
