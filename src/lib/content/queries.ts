import type {
  Category,
  CodingPattern,
  CodingProblem,
  CodingTrack,
  Concept,
  Diagram,
  Lesson,
  Module,
  Path,
  Problem,
  Scenario,
} from "#site/content";

// Pure query functions over validated content. src/lib/content/index.ts binds
// them to the generated Velite data; tests bind them to fixtures.

export type Item = Lesson | Problem;

export interface ContentSource {
  lessons: Lesson[];
  problems: Problem[];
  concepts: Concept[];
  paths: Path[];
  modules: Module[];
  categories: Category[];
  diagrams: Diagram[];
  scenarios: Scenario[];
  codingProblems: CodingProblem[];
  codingPatterns: CodingPattern[];
  codingTrack: CodingTrack;
}

export interface QueryOptions {
  // Show drafts and in-review items (development and preview deployments).
  includeDrafts: boolean;
}

export interface ModuleWithLessons {
  module: Module;
  lessons: Lesson[];
}

export interface PathWithItems {
  path: Path;
  groups: { title: string; items: Item[] }[];
}

export interface PatternWithProblems {
  pattern: CodingPattern;
  problems: CodingProblem[];
}

// One row of the Coding hub. `problem` is set when the problem is written and
// visible; otherwise the row is shown as "Coming soon".
export interface CatalogEntry {
  id: string;
  title: string;
  difficulty: CodingProblem["difficulty"];
  leetcode?: CodingProblem["leetcode"];
  problem?: CodingProblem;
}

export interface PatternCatalog {
  pattern: CodingPattern;
  entries: CatalogEntry[];
}

export function createContentQueries(
  source: ContentSource,
  { includeDrafts }: QueryOptions,
) {
  const isVisible = (item: { status: Item["status"] }) =>
    includeDrafts || item.status === "published";

  const lessonsById = new Map(source.lessons.map((l) => [l.id, l]));
  const problemsById = new Map(source.problems.map((p) => [p.id, p]));
  const modulesById = new Map(source.modules.map((m) => [m.id, m]));
  const categoriesById = new Map<string, Category>(
    source.categories.map((c) => [c.id, c]),
  );
  const conceptsById = new Map(source.concepts.map((c) => [c.id, c]));
  const pathsById = new Map(source.paths.map((p) => [p.id, p]));
  const diagramsById = new Map(source.diagrams.map((d) => [d.id, d]));
  const scenariosById = new Map(source.scenarios.map((s) => [s.id, s]));
  const codingProblemsById = new Map(
    source.codingProblems.map((p) => [p.id, p]),
  );
  const codingPatternsById = new Map(
    source.codingPatterns.map((p) => [p.id, p]),
  );

  const getCodingProblem = (id: string): CodingProblem | undefined => {
    const problem = codingProblemsById.get(id);
    return problem && isVisible(problem) ? problem : undefined;
  };

  // Patterns in track order with their visible problems; empty ones are hidden.
  const getCodingPatterns = (): PatternWithProblems[] =>
    source.codingTrack.patterns.flatMap((patternId) => {
      const pattern = codingPatternsById.get(patternId);
      if (!pattern) return [];
      const problems = pattern.problems.flatMap((entry) =>
        typeof entry === "string" ? (getCodingProblem(entry) ?? []) : [],
      );
      return problems.length > 0 ? [{ pattern, problems }] : [];
    });

  // Every pattern in track order with all of its entries: written problems
  // link to their page; planned ones, and drafts hidden in production, are
  // listed as coming soon.
  const getCodingCatalog = (): PatternCatalog[] =>
    source.codingTrack.patterns.flatMap((patternId) => {
      const pattern = codingPatternsById.get(patternId);
      if (!pattern) return [];
      const entries = pattern.problems.flatMap((entry): CatalogEntry[] => {
        if (typeof entry !== "string") return [entry];
        const written = codingProblemsById.get(entry);
        if (!written) return [];
        const { id, title, difficulty, leetcode } = written;
        return [
          {
            id,
            title,
            difficulty,
            leetcode,
            problem: isVisible(written) ? written : undefined,
          },
        ];
      });
      return entries.length > 0 ? [{ pattern, entries }] : [];
    });

  // All visible coding problems in hub order.
  const getCodingProblems = (): CodingProblem[] =>
    getCodingPatterns().flatMap(({ problems }) => problems);

  // Lessons and problems share one id namespace (enforced by validate.ts).
  const getItem = (id: string): Item | undefined => {
    const item = lessonsById.get(id) ?? problemsById.get(id);
    return item && isVisible(item) ? item : undefined;
  };

  // Resolves ids in order, dropping hidden or unknown ones.
  const getItems = (ids: string[]): Item[] =>
    ids.flatMap((id) => getItem(id) ?? []);

  const getModuleTree = (categoryId: string): ModuleWithLessons[] =>
    (categoriesById.get(categoryId)?.modules ?? []).flatMap((moduleId) => {
      const mod = modulesById.get(moduleId);
      if (!mod) return [];
      const lessons = mod.items.flatMap((id) => {
        const lesson = lessonsById.get(id);
        return lesson && isVisible(lesson) ? [lesson] : [];
      });
      // Modules with no visible lessons are hidden entirely.
      return lessons.length > 0 ? [{ module: mod, lessons }] : [];
    });

  // All visible lessons of a category in reading order.
  const getLessons = (categoryId: string): Lesson[] =>
    getModuleTree(categoryId).flatMap(({ lessons }) => lessons);

  const getProblems = (categoryId: string): Problem[] =>
    (categoriesById.get(categoryId)?.problems ?? []).flatMap((id) => {
      const problem = problemsById.get(id);
      return problem && isVisible(problem) ? [problem] : [];
    });

  return {
    getCategories: (): Category[] => source.categories,
    getCategory: (id: string): Category | undefined => categoriesById.get(id),

    getModule: (id: string): Module | undefined => modulesById.get(id),
    getModuleTree,
    getLessons,
    getProblems,

    getLesson: (categoryId: string, id: string): Lesson | undefined => {
      const lesson = lessonsById.get(id);
      return lesson && lesson.category === categoryId && isVisible(lesson)
        ? lesson
        : undefined;
    },

    getProblem: (categoryId: string, id: string): Problem | undefined => {
      const problem = problemsById.get(id);
      return problem && problem.category === categoryId && isVisible(problem)
        ? problem
        : undefined;
    },

    getItem,
    getItems,

    // Previous and next lesson in reading order, across module boundaries.
    getLessonNeighbors: (categoryId: string, id: string) => {
      const lessons = getLessons(categoryId);
      const index = lessons.findIndex((lesson) => lesson.id === id);
      return {
        previous: index > 0 ? lessons[index - 1] : undefined,
        next:
          index >= 0 && index < lessons.length - 1
            ? lessons[index + 1]
            : undefined,
      };
    },

    // Previous and next problem in the category's problem order.
    getProblemNeighbors: (categoryId: string, id: string) => {
      const problems = getProblems(categoryId);
      const index = problems.findIndex((problem) => problem.id === id);
      return {
        previous: index > 0 ? problems[index - 1] : undefined,
        next:
          index >= 0 && index < problems.length - 1
            ? problems[index + 1]
            : undefined,
      };
    },

    // Visible items that list `id` as a prerequisite or related item.
    getBacklinks: (id: string): Item[] =>
      [...source.lessons, ...source.problems].filter(
        (item) =>
          isVisible(item) &&
          (item.prerequisites.includes(id) || item.related.includes(id)),
      ),

    getConcepts: (): Concept[] =>
      [...source.concepts].sort((a, b) => a.term.localeCompare(b.term)),
    getConcept: (id: string): Concept | undefined => conceptsById.get(id),

    // Visible items that reference a concept.
    getItemsForConcept: (conceptId: string): Item[] =>
      [...source.lessons, ...source.problems].filter(
        (item) => isVisible(item) && item.concepts.includes(conceptId),
      ),

    getDiagram: (id: string): Diagram | undefined => diagramsById.get(id),
    getScenario: (id: string): Scenario | undefined => scenariosById.get(id),

    getCodingTrack: (): CodingTrack => source.codingTrack,
    getCodingPattern: (id: string): CodingPattern | undefined =>
      codingPatternsById.get(id),
    getCodingPatterns,
    getCodingCatalog,
    getCodingProblems,
    getCodingProblem,
    getCodingProblemsByIds: (ids: string[]): CodingProblem[] =>
      ids.flatMap((id) => getCodingProblem(id) ?? []),

    // Previous and next coding problem in hub order, across patterns.
    getCodingProblemNeighbors: (id: string) => {
      const problems = getCodingProblems();
      const index = problems.findIndex((problem) => problem.id === id);
      return {
        previous: index > 0 ? problems[index - 1] : undefined,
        next:
          index >= 0 && index < problems.length - 1
            ? problems[index + 1]
            : undefined,
      };
    },

    getPaths: (): Path[] => source.paths,
    getPath: (id: string): PathWithItems | undefined => {
      const path = pathsById.get(id);
      if (!path) return undefined;
      return {
        path,
        groups: path.groups.map((group) => ({
          title: group.title,
          items: getItems(group.items),
        })),
      };
    },
  };
}

export type ContentQueries = ReturnType<typeof createContentQueries>;
