import type { Metadata } from "next";
import { notFound } from "next/navigation";

import {
  ContentLayout,
  proseClassName,
} from "@/components/content-page/content-layout";
import { ItemHeader } from "@/components/content-page/item-header";
import { ItemPager } from "@/components/content-page/item-pager";
import {
  Prerequisites,
  RelatedContent,
} from "@/components/content-page/related-items";
import {
  MobileTableOfContents,
  TableOfContents,
} from "@/components/lesson/table-of-contents";
import { flattenToc } from "@/components/lesson/toc";
import { mdxComponents } from "@/components/mdx/mdx-components";
import { PageFeedback } from "@/features/feedback/page-feedback";
import { JsonLd } from "@/components/seo/json-ld";
import { ProgressActions } from "@/features/progress/components";
import { MDXContent } from "@/components/mdx/mdx-content";
import { ProblemSidebar } from "@/components/problem/problem-sidebar";
import { ThinkFirstToggle } from "@/components/problem/think-first-toggle";
import {
  categoryHref,
  content,
  difficultyLabel,
  problemHref,
  problemsHref,
  seniorityLabel,
} from "@/lib/content";
import { sectionTimeLabel } from "@/lib/content/problem-timeline";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";
import { siteConfig } from "@/lib/site";

export function generateStaticParams() {
  const params = content.getCategories().flatMap((category) =>
    content.getProblems(category.id).map((problem) => ({
      category: category.id,
      slug: problem.id,
    })),
  );
  // Cache Components requires at least one param; see the lesson page.
  return params.length > 0
    ? params
    : [{ category: "system-design", slug: "no-problems" }];
}

async function getProblemFromParams(
  params: PageProps<"/[category]/problems/[slug]">["params"],
) {
  const { category, slug } = await params;
  return content.getProblem(category, slug);
}

export async function generateMetadata({
  params,
}: PageProps<"/[category]/problems/[slug]">): Promise<Metadata> {
  const problem = await getProblemFromParams(params);
  if (!problem) return { title: "Page not found" };
  return pageMetadata({
    title: problem.title,
    description: problem.summary,
    path: problemHref(problem),
    type: "article",
    modifiedTime: problem.updated,
  });
}

export default async function ProblemPage({
  params,
}: PageProps<"/[category]/problems/[slug]">) {
  const problem = await getProblemFromParams(params);
  if (!problem) notFound();

  const category = content.getCategory(problem.category);
  const problems = content.getProblems(problem.category);
  const { previous, next } = content.getProblemNeighbors(
    problem.category,
    problem.id,
  );
  // The right rail doubles as an interview timeline: each section shows the
  // part of a 45-minute interview it belongs to.
  const timeline = flattenToc(problem.toc, 1).map((item) => ({
    ...item,
    note: sectionTimeLabel(item.title),
  }));
  const toTarget = (item?: typeof previous) =>
    item && { title: item.title, href: problemHref(item) };

  return (
    <ContentLayout
      sidebar={
        <ProblemSidebar
          categoryId={problem.category}
          problems={problems}
          currentProblemId={problem.id}
        />
      }
      drawerLabel="Problems"
      drawerTitle={`${category?.title ?? ""} problems`}
      rightRail={
        <TableOfContents items={timeline} heading="Interview timeline" />
      }
    >
      <ItemHeader
        crumbs={[
          {
            label: category?.title ?? problem.category,
            href: categoryHref(problem.category),
          },
          { label: "Problems", href: problemsHref(problem.category) },
        ]}
        title={problem.title}
        summary={problem.summary}
        status={problem.status}
        pills={[
          difficultyLabel(problem.difficulty),
          seniorityLabel(problem.seniority),
        ]}
        meta={`${problem.estimatedInterviewTime} min interview`}
      >
        <div className="flex flex-wrap gap-2">
          <ProgressActions id={problem.id} />
          <ThinkFirstToggle />
        </div>
      </ItemHeader>

      <JsonLd
        data={[
          articleJsonLd(
            { ...problem, url: `${siteConfig.url}${problemHref(problem)}` },
            siteConfig.name,
          ),
          breadcrumbJsonLd([
            {
              name: category?.title ?? problem.category,
              url: `${siteConfig.url}${categoryHref(problem.category)}`,
            },
            {
              name: "Problems",
              url: `${siteConfig.url}${problemsHref(problem.category)}`,
            },
            {
              name: problem.title,
              url: `${siteConfig.url}${problemHref(problem)}`,
            },
          ]),
        ]}
      />

      <MobileTableOfContents items={timeline} />

      <Prerequisites items={content.getItems(problem.prerequisites)} />

      <div className={proseClassName}>
        <MDXContent code={problem.body} components={mdxComponents} />
      </div>

      <RelatedContent
        related={content.getItems(problem.related)}
        referencedBy={content.getBacklinks(problem.id)}
        concepts={problem.concepts.flatMap(
          (id) => content.getConcept(id) ?? [],
        )}
      />

      <PageFeedback
        id={problem.id}
        title={problem.title}
        path={problemHref(problem)}
      />

      <ItemPager
        label="Previous and next problems"
        previous={toTarget(previous)}
        next={toTarget(next)}
      />
    </ContentLayout>
  );
}
