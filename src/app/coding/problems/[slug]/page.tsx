import type { Metadata } from "next";
import type { MDXComponents } from "mdx/types";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";

import { ApproachTable } from "@/components/coding/approach-table";
import { CodingSidebar } from "@/components/coding/coding-sidebar";
import { SolutionCode } from "@/components/coding/solution-code";
import {
  ContentLayout,
  proseClassName,
} from "@/components/content-page/content-layout";
import { ItemHeader } from "@/components/content-page/item-header";
import { ItemPager } from "@/components/content-page/item-pager";
import { RelatedContent } from "@/components/content-page/related-items";
import {
  MobileTableOfContents,
  TableOfContents,
} from "@/components/lesson/table-of-contents";
import { flattenToc } from "@/components/lesson/toc";
import { mdxComponents } from "@/components/mdx/mdx-components";
import { MDXContent } from "@/components/mdx/mdx-content";
import { ThinkFirstToggle } from "@/components/problem/think-first-toggle";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { PageFeedback } from "@/features/feedback/page-feedback";
import { ProgressActions } from "@/features/progress/components";
import {
  codingDifficultyLabel,
  codingHref,
  codingPatternHref,
  codingProblemHref,
  content,
} from "@/lib/content";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";
import { siteConfig } from "@/lib/site";

export function generateStaticParams() {
  const params = content
    .getCodingProblems()
    .map((problem) => ({ slug: problem.id }));
  // Cache Components requires at least one param; this one 404s.
  return params.length > 0 ? params : [{ slug: "no-problems" }];
}

async function getProblemFromParams(
  params: PageProps<"/coding/problems/[slug]">["params"],
) {
  const { slug } = await params;
  return content.getCodingProblem(slug);
}

export async function generateMetadata({
  params,
}: PageProps<"/coding/problems/[slug]">): Promise<Metadata> {
  const problem = await getProblemFromParams(params);
  if (!problem) return { title: "Page not found" };
  return pageMetadata({
    title: problem.title,
    description: problem.summary,
    path: codingProblemHref(problem.id),
    type: "article",
    modifiedTime: problem.updated,
  });
}

export default async function CodingProblemPage({
  params,
}: PageProps<"/coding/problems/[slug]">) {
  const problem = await getProblemFromParams(params);
  if (!problem) notFound();

  const track = content.getCodingTrack();
  const pattern = content.getCodingPattern(problem.pattern);
  const { previous, next } = content.getCodingProblemNeighbors(problem.id);
  const toc = flattenToc(problem.toc, 1);
  const toTarget = (item?: typeof previous) =>
    item && { title: item.title, href: codingProblemHref(item.id) };

  // <Solution approach="…" /> renders the tested code for one approach.
  const components: MDXComponents = {
    ...mdxComponents,
    Solution: ({ approach }: { approach: string }) => {
      const found = problem.approaches.find((a) => a.id === approach);
      if (!found) {
        throw new Error(
          `Coding problem "${problem.id}": <Solution approach="${approach}" /> is not in its approaches`,
        );
      }
      return <SolutionCode approach={found} />;
    },
  };

  const url = (path: string) => `${siteConfig.url}${path}`;

  return (
    <ContentLayout
      sidebar={
        <CodingSidebar
          patterns={content.getCodingPatterns()}
          currentProblemId={problem.id}
        />
      }
      drawerLabel="Problems"
      drawerTitle={`${track.title} problems`}
      rightRail={<TableOfContents items={toc} />}
    >
      <ItemHeader
        crumbs={[
          { label: track.title, href: codingHref },
          {
            label: pattern?.title ?? problem.pattern,
            href: codingPatternHref(problem.pattern),
          },
        ]}
        title={problem.title}
        summary={problem.summary}
        status={problem.status}
        pills={[
          codingDifficultyLabel(problem.difficulty),
          pattern?.title ?? problem.pattern,
        ]}
        meta={
          problem.leetcode &&
          `LeetCode ${problem.leetcode.number}${problem.leetcode.premium ? " · Premium" : ""}`
        }
      >
        <div className="flex flex-wrap gap-2">
          <ProgressActions id={problem.id} />
          <ThinkFirstToggle />
          {problem.leetcode && (
            <Button variant="outline" size="sm" asChild>
              <a href={problem.leetcode.url} target="_blank" rel="noreferrer">
                <ExternalLink aria-hidden="true" />
                Solve on LeetCode
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </Button>
          )}
        </div>
      </ItemHeader>

      <JsonLd
        data={[
          articleJsonLd(
            { ...problem, url: url(codingProblemHref(problem.id)) },
            siteConfig.name,
          ),
          breadcrumbJsonLd([
            { name: track.title, url: url(codingHref) },
            {
              name: pattern?.title ?? problem.pattern,
              url: url(codingPatternHref(problem.pattern)),
            },
            { name: problem.title, url: url(codingProblemHref(problem.id)) },
          ]),
        ]}
      />

      <MobileTableOfContents items={toc} />

      <div className={proseClassName}>
        <MDXContent code={problem.body} components={components} />
      </div>

      {problem.approaches.length > 1 && (
        <ApproachTable approaches={problem.approaches} />
      )}

      <RelatedContent
        related={content.getCodingProblemsByIds(problem.related)}
        referencedBy={[]}
        concepts={[]}
      />

      <PageFeedback
        id={problem.id}
        title={problem.title}
        path={codingProblemHref(problem.id)}
      />

      <ItemPager
        label="Previous and next problems"
        previous={toTarget(previous)}
        next={toTarget(next)}
      />
    </ContentLayout>
  );
}
