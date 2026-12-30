import { readFile } from "node:fs/promises";
import { dirname, join, relative } from "node:path";

import { codeToHtml } from "shiki";

import type { approachIds, codeLanguages } from "./schema";

// Loads a coding problem's solution files at build time (from velite.config.ts).
// Each approach lives in solutions/<approach>.cpp and solutions/<approach>.py
// next to the problem's index.mdx; scripts/test-solutions.mjs compiles and
// tests the same files, so the page only ever shows code that passes.

type ApproachId = (typeof approachIds)[number];
type Language = (typeof codeLanguages)[number];

export interface SolutionCode {
  source: string;
  // Shiki HTML with --shiki-light / --shiki-dark colors, like MDX code blocks.
  html: string;
}

const extensions: Record<Language, string> = { cpp: "cpp", python: "py" };

export function solutionPath(
  problemFile: string,
  approach: ApproachId,
  language: Language,
) {
  return join(
    dirname(problemFile),
    "solutions",
    `${approach}.${extensions[language]}`,
  );
}

export async function loadSolutionCode(
  problemFile: string,
  approach: ApproachId,
  language: Language,
): Promise<SolutionCode> {
  const path = solutionPath(problemFile, approach, language);
  let source: string;
  try {
    source = (await readFile(path, "utf8")).trimEnd();
  } catch {
    throw new Error(
      `Missing solution file ${relative(process.cwd(), path)} for approach "${approach}"`,
    );
  }
  const html = await codeToHtml(source, {
    lang: language,
    themes: { light: "github-light", dark: "github-dark" },
    defaultColor: false,
  });
  return { source, html };
}
