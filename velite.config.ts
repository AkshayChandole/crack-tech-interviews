import rehypeShiki, { type RehypeShikiOptions } from "@shikijs/rehype";
import rehypeSlug from "rehype-slug";
import { defineCollection, defineConfig, s } from "velite";

import {
  categorySchema,
  codeLanguages,
  codingPatternSchema,
  codingProblemFrontmatter,
  codingTrackSchema,
  conceptFrontmatter,
  diagramMeta,
  lessonFrontmatter,
  moduleSchema,
  pathSchema,
  problemFrontmatter,
  scenarioSchema,
} from "./src/lib/content/schema";
import { loadSolutionCode } from "./src/lib/content/solution-code";
import { validateContent } from "./src/lib/content/validate";

// Code blocks are highlighted at build time. With defaultColor: false, tokens
// carry --shiki-light / --shiki-dark, switched by theme in globals.css.
const shikiOptions: RehypeShikiOptions = {
  themes: { light: "github-light", dark: "github-dark" },
  defaultColor: false,
  transformers: [
    {
      name: "language-label",
      pre(node) {
        node.properties["data-language"] = this.options.lang;
      },
    },
  ],
};

const lessons = defineCollection({
  name: "Lesson",
  pattern: "*/lessons/**/*.mdx",
  schema: lessonFrontmatter.extend({
    toc: s.toc(),
    metadata: s.metadata(),
    body: s.mdx(),
  }),
});

const problems = defineCollection({
  name: "Problem",
  // Coding problems have their own schema (below).
  pattern: ["*/problems/**/*.mdx", "!coding/**"],
  schema: problemFrontmatter.extend({
    toc: s.toc(),
    metadata: s.metadata(),
    body: s.mdx(),
  }),
});

// Each coding problem is a folder: index.mdx plus solutions/ and tests/.
// Solution files are read and highlighted here, so a missing file fails the build.
const codingProblems = defineCollection({
  name: "CodingProblem",
  pattern: "coding/problems/*/index.mdx",
  schema: codingProblemFrontmatter
    .extend({
      toc: s.toc(),
      metadata: s.metadata(),
      body: s.mdx(),
    })
    .transform(async (problem, { meta }) => ({
      ...problem,
      approaches: await Promise.all(
        problem.approaches.map(async (approach) => ({
          ...approach,
          code: Object.fromEntries(
            await Promise.all(
              codeLanguages.map(
                async (language) =>
                  [
                    language,
                    await loadSolutionCode(meta.path, approach.id, language),
                  ] as const,
              ),
            ),
          ) as Record<
            (typeof codeLanguages)[number],
            Awaited<ReturnType<typeof loadSolutionCode>>
          >,
        })),
      ),
    })),
});

const codingPatterns = defineCollection({
  name: "CodingPattern",
  pattern: "coding/patterns/*.yaml",
  schema: codingPatternSchema,
});

const codingTrack = defineCollection({
  name: "CodingTrack",
  pattern: "coding/track.yaml",
  single: true,
  schema: codingTrackSchema,
});

const concepts = defineCollection({
  name: "Concept",
  pattern: "concepts/**/*.mdx",
  schema: conceptFrontmatter.extend({
    body: s.mdx(),
  }),
});

const paths = defineCollection({
  name: "Path",
  pattern: "paths/**/*.yaml",
  schema: pathSchema,
});

const modules = defineCollection({
  name: "Module",
  pattern: "*/modules/*.yaml",
  schema: moduleSchema,
});

// Velite ignores files starting with "_", so the category file is category.yaml.
const categories = defineCollection({
  name: "Category",
  pattern: "*/category.yaml",
  schema: categorySchema,
});

const diagrams = defineCollection({
  name: "Diagram",
  pattern: "diagrams/*/meta.yaml",
  schema: diagramMeta.extend({ light: s.file(), dark: s.file() }),
});

const scenarios = defineCollection({
  name: "Scenario",
  pattern: "scenarios/*.yaml",
  schema: scenarioSchema,
});

export default defineConfig({
  root: "content",
  output: {
    data: ".velite",
    assets: "public/static",
    base: "/static/",
    name: "[name]-[hash:6].[ext]",
    clean: true,
  },
  collections: {
    lessons,
    problems,
    codingProblems,
    codingPatterns,
    codingTrack,
    concepts,
    paths,
    modules,
    categories,
    diagrams,
    scenarios,
  },
  // Validation errors fail the build instead of only being logged.
  strict: true,
  mdx: {
    rehypePlugins: [
      // Heading ids use the same slugger as s.toc(), so TOC links match anchors.
      rehypeSlug,
      [rehypeShiki, shikiOptions],
    ],
  },
  prepare: (data) => {
    const errors = validateContent(data);
    if (errors.length > 0) {
      throw new Error(
        `Content validation failed (${errors.length}):\n${errors.map((e) => `  - ${e}`).join("\n")}`,
      );
    }
  },
});
