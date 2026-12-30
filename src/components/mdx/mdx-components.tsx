import type { MDXComponents } from "mdx/types";

import { Callout } from "./callout";
import { CodeBlock } from "./code-block";
import { Table } from "./table";
import { Takeaways } from "./takeaways";

// Components available in lesson and problem MDX. Using a component that
// isn't listed here fails the page render, and therefore the build.
export const mdxComponents: MDXComponents = {
  Callout,
  Takeaways,
  table: Table,
  pre: CodeBlock,
};
