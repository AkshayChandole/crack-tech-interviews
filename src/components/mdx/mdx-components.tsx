import type { MDXComponents } from "mdx/types";

import { ThinkFirst } from "@/components/problem/think-first";

import { Callout } from "./callout";
import { CodeBlock } from "./code-block";
import { Concept } from "./concept";
import { Diagram } from "./diagram";
import { LevelComparison, Senior, Staff } from "./level-comparison";
import { Scenario } from "./scenario";
import { Table } from "./table";
import { Takeaways } from "./takeaways";

// Components available in lesson and problem MDX. Using a component that
// isn't listed here fails the page render, and therefore the build.
export const mdxComponents: MDXComponents = {
  Callout,
  Concept,
  Diagram,
  Scenario,
  Takeaways,
  ThinkFirst,
  LevelComparison,
  Senior,
  Staff,
  table: Table,
  pre: CodeBlock,
};
