# CrackTechInterviews

[![CI](https://github.com/AkshayChandole/crack-tech-interviews/actions/workflows/ci.yml/badge.svg)](https://github.com/AkshayChandole/crack-tech-interviews/actions/workflows/ci.yml)

Deep, visual system design and coding interview preparation for senior and staff engineers.

## Getting started

Requirements: **Node.js 24 LTS** (see `.nvmrc`) and **pnpm** (version pinned in `package.json`, enabled via Corepack).

```bash
nvm use
corepack enable pnpm
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

In development, [http://localhost:3000/dev/tokens](http://localhost:3000/dev/tokens) previews the design tokens (colors, typography, diagram palette) in both themes. Design tokens live in `src/styles/tokens.css`.

## Environment variables

All optional; see [`.env.example`](.env.example).

| Variable                                | Purpose                                                                |
| --------------------------------------- | ---------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`                  | Absolute URL for canonical links, the sitemap, and social cards        |
| `SHOW_DRAFTS`                           | `true` shows drafts and in-review content (use on preview deployments) |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`          | Enables Plausible analytics (cookieless) for this domain               |
| `NEXT_PUBLIC_SENTRY_DSN` / `SENTRY_DSN` | Enables Sentry error monitoring in the browser / on the server         |

Without the analytics and Sentry variables, neither is loaded.

## Scripts

| Command               | Description                                                                                  |
| --------------------- | -------------------------------------------------------------------------------------------- |
| `pnpm dev`            | Start the development server                                                                 |
| `pnpm build`          | Create a production build                                                                    |
| `pnpm start`          | Serve the production build                                                                   |
| `pnpm content`        | Build and validate content with Velite                                                       |
| `pnpm lint`           | Run ESLint                                                                                   |
| `pnpm typecheck`      | Build content, generate route types, and run the TypeScript compiler                         |
| `pnpm format`         | Format all files with Prettier                                                               |
| `pnpm format:check`   | Check formatting without changing files                                                      |
| `pnpm test`           | Run unit tests once                                                                          |
| `pnpm test:watch`     | Run unit tests in watch mode                                                                 |
| `pnpm test:e2e`       | Run Playwright smoke tests against a production build (build with `SHOW_DRAFTS=true` first)  |
| `pnpm test:solutions` | Compile and test every coding solution (C++ and Python); pass problem ids to test only those |

## Content

All content lives in `content/` and is validated against the schemas in `src/lib/content/schema.ts` (see the [content model](docs/content-model.md)):

| Type           | Location                                 |
| -------------- | ---------------------------------------- |
| Category       | `content/<category>/category.yaml`       |
| Module         | `content/<category>/modules/<id>.yaml`   |
| Lesson         | `content/<category>/lessons/<id>.mdx`    |
| Problem        | `content/<category>/problems/<id>.mdx`   |
| Concept        | `content/concepts/<id>.mdx`              |
| Path           | `content/paths/<id>.yaml`                |
| Coding track   | `content/coding/track.yaml`              |
| Coding pattern | `content/coding/patterns/<id>.yaml`      |
| Coding problem | `content/coding/problems/<id>/index.mdx` |

Invalid content fails `pnpm content`, `pnpm typecheck`, and `pnpm build`. Besides per-file schemas, every build checks that references resolve, ids are unique, prerequisites have no cycles, published items are reviewed, and problems use the required sections (`src/lib/content/validate.ts`). In `pnpm dev`, errors are logged and the last valid content stays in place.

Pages read content only through the query layer in `src/lib/content` (`import { content } from "@/lib/content"`), never from `#site/content` directly. Production shows published items only; drafts and in-review items appear in development, or anywhere `SHOW_DRAFTS=true` is set (for example, preview deployments). In development, [http://localhost:3000/dev/content](http://localhost:3000/dev/content) lists everything the query layer returns.

`pnpm dev` and `pnpm build` run Velite automatically (watching for changes in dev). Generated output goes to `.velite/` and is imported as `#site/content`.

### Writing lessons

Besides standard Markdown (headings, lists, tables, `inline code`), lessons can use these components. Leave a blank line between a component's tags and any Markdown inside it.

````mdx
<Callout type="tip">Name the algorithm and why it fits.</Callout>
<Callout type="staff">What a staff-level answer adds.</Callout>
<Callout type="mistake">A trap candidates fall into.</Callout>

## Key takeaways

<Takeaways>

- First takeaway.
- Second takeaway.

</Takeaways>

```nginx
upstream app { least_conn; server 10.0.1.10:8080; }
```
````

- **Callout** types: `tip` (Interview tip), `staff` (Staff insight), `mistake` (Common mistake). An optional `title` overrides the label.
- **Takeaways** wraps the list under the `## Key takeaways` heading, so the heading stays in the table of contents.
- **Concept**: `<Concept id="health-check">health checks</Concept>` (or self-closing, showing the concept's term) renders the term with a definition card. An unknown id fails the build. Also list the concept in the frontmatter `concepts`, so it appears under "Concepts" and on the concept's page.
- **Diagram**: `<Diagram id="load-balancer-overview" />` shows a registered diagram (`content/diagrams/<id>/` with `meta.yaml`, `light.svg`, `dark.svg`) in the current theme, with a zoomable full-screen view. `alt` text is required; an unknown id fails the build.
- **Scenario**: `<Scenario id="lb-round-robin" />` plays an animated, step-through scenario from `content/scenarios/<id>.yaml` (format in the [content model](docs/content-model.md#42-interactive--animated-scenarios)). An unknown id fails the build.
- **ThinkFirst** (problems): `<ThinkFirst question="…" hints={["…", "…"]}>solution</ThinkFirst>` pauses the reader with a question and optional hints before revealing the wrapped solution. Readers can turn prompts off.
- **LevelComparison** (problems): `<LevelComparison><Senior>…</Senior><Staff>…</Staff></LevelComparison>` shows what a senior answer covers next to what a staff answer adds.
- **Code blocks** are highlighted at build time (Shiki) with a language label and a copy button. A language Shiki doesn't know renders as plain, unhighlighted code.
- **Tables** scroll horizontally on narrow screens.

### Writing coding problems

Each coding problem is a folder:

```
content/coding/problems/two-sum/
  index.mdx                 # frontmatter, write-up, and <Solution /> tags
  solutions/
    brute-force.cpp  brute-force.py
    better.cpp       better.py      # only if the problem has a better approach
    optimal.cpp      optimal.py
  tests/
    tests.cpp                       # shared by every C++ approach
    tests.py                        # shared by every Python approach
```

- Start from a "Coming soon" entry in `content/coding/patterns/<id>.yaml`: create `content/coding/problems/<id>/` with the same id, then replace the planned entry with the bare id. Each LeetCode problem may be listed only once.
- Write the problem statement and examples **in your own words** and link the original through `leetcode.url` (omit `leetcode` for problems that aren't on LeetCode); don't copy LeetCode's text.
- Frontmatter lists the `approaches` in order (`brute-force`, optional `better`, `optimal`) with a short `name` and `time` and `space` complexity. A problem with only one sensible solution uses a single `solution` approach and a `## Solution` section instead. List the problem under its pattern in `content/coding/patterns/<id>.yaml`.
- The page needs these `##` sections in order: Problem statement, Examples, Constraints, How to approach it, Brute force, Better (only when declared), Optimal, Worked example, Edge cases & common mistakes, Follow-up questions. Each approach section has the `###` sub-sections Intuition, Algorithm, Code, and Complexity. The build fails otherwise.
- Under each `### Code`, `<Solution approach="optimal" />` shows that approach's files as C++ and Python tabs.
- Solution files hold only the `Solution` class, as on LeetCode. C++ files are compiled with `scripts/solutions/prelude.hpp` (standard headers and `using namespace std`). `tests.cpp` has a `main()` that calls `expect_eq(actual, expected, "label")` and returns `testing::finish()`; `tests.py` defines `run(Solution, expect_eq)`. Keep large cases small enough for the brute force to finish in a few seconds.
- Run `pnpm test:solutions two-sum` while writing. CI runs every problem, so wrong or non-compiling code can't be merged.

The available components are registered in `src/components/mdx/mdx-components.tsx`; using any other component fails the build when that page is rendered. CI builds with `SHOW_DRAFTS=true`, so this is caught for drafts too.

## UI components

UI primitives come from [shadcn/ui](https://ui.shadcn.com) (Radix base, Nova style) and live in `src/components/ui/`. Add a component with:

```bash
pnpm dlx shadcn@latest add <component>
```

Review the diff before committing: if the CLI adds color variables to `src/app/globals.css`, move them into `src/styles/tokens.css` as hex values so the contrast test covers them. Don't run `shadcn init` again; it overwrites the design tokens.

## Documentation

- [Content model](docs/content-model.md)
- [MVP features & UI/UX](docs/mvp-features-ux.md)
- [Architecture](docs/architecture.md)
- [Roadmap](docs/roadmap.md)
- [Deployment](docs/deployment.md)

## Contributing

`main` is protected. Every change goes through a pull request from its own branch, one focused commit per pull request. See the [roadmap](docs/roadmap.md) for the delivery workflow.

CI runs on every pull request and on pushes to `main`: format check, lint, typecheck, unit tests, solution tests, build, and Playwright smoke tests. Run the same checks locally before pushing:

```bash
pnpm format:check && pnpm lint && pnpm typecheck && pnpm test && pnpm test:solutions
```

```bash
SHOW_DRAFTS=true pnpm build && pnpm test:e2e
```

The first run of `pnpm test:e2e` needs Playwright's browser: `pnpm exec playwright install chromium`. `pnpm test:solutions` needs a C++20 compiler (`c++`, or set `CXX`) and Python 3.9 or later (`python3`, or set `PYTHON`).
