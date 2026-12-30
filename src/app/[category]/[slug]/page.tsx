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
import { LessonSidebar } from "@/components/lesson/lesson-sidebar";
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
import {
  categoryHref,
  content,
  difficultyLabel,
  lessonHref,
  lessonKindLabel,
  readingTimeLabel,
  seniorityLabel,
} from "@/lib/content";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";
import { siteConfig } from "@/lib/site";

export function generateStaticParams() {
  const params = content.getCategories().flatMap((category) =>
    content.getLessons(category.id).map((lesson) => ({
      category: category.id,
      slug: lesson.id,
    })),
  );
  // Cache Components requires at least one param. When no lesson is visible
  // (e.g. only drafts in production), prerender a placeholder that 404s.
  return params.length > 0
    ? params
    : [{ category: "system-design", slug: "no-lessons" }];
}

async function getLessonFromParams(
  params: PageProps<"/[category]/[slug]">["params"],
) {
  const { category, slug } = await params;
  return content.getLesson(category, slug);
}

export async function generateMetadata({
  params,
}: PageProps<"/[category]/[slug]">): Promise<Metadata> {
  const lesson = await getLessonFromParams(params);
  if (!lesson) return { title: "Page not found" };
  return pageMetadata({
    title: lesson.title,
    description: lesson.summary,
    path: lessonHref(lesson),
    type: "article",
    modifiedTime: lesson.updated,
  });
}

export default async function LessonPage({
  params,
}: PageProps<"/[category]/[slug]">) {
  const lesson = await getLessonFromParams(params);
  if (!lesson) notFound();

  const category = content.getCategory(lesson.category);
  const lessonModule = content.getModule(lesson.module);
  const tree = content.getModuleTree(lesson.category);
  const { previous, next } = content.getLessonNeighbors(
    lesson.category,
    lesson.id,
  );
  const toc = flattenToc(lesson.toc);
  const toTarget = (item?: typeof previous) =>
    item && { title: item.title, href: lessonHref(item) };

  return (
    <ContentLayout
      sidebar={<LessonSidebar tree={tree} currentLessonId={lesson.id} />}
      drawerLabel="Lessons"
      drawerTitle={category?.title ?? "Lessons"}
      rightRail={<TableOfContents items={toc} />}
    >
      <ItemHeader
        crumbs={[
          {
            label: category?.title ?? lesson.category,
            href: categoryHref(lesson.category),
          },
          { label: lessonModule?.title ?? lesson.module },
        ]}
        title={lesson.title}
        summary={lesson.summary}
        status={lesson.status}
        pills={[
          lessonKindLabel(lesson.kind),
          difficultyLabel(lesson.difficulty),
          seniorityLabel(lesson.seniority),
        ]}
        meta={readingTimeLabel(lesson.metadata.readingTime)}
      >
        <ProgressActions id={lesson.id} />
      </ItemHeader>

      <JsonLd
        data={[
          articleJsonLd(
            { ...lesson, url: `${siteConfig.url}${lessonHref(lesson)}` },
            siteConfig.name,
          ),
          breadcrumbJsonLd([
            {
              name: category?.title ?? lesson.category,
              url: `${siteConfig.url}${categoryHref(lesson.category)}`,
            },
            {
              name: lesson.title,
              url: `${siteConfig.url}${lessonHref(lesson)}`,
            },
          ]),
        ]}
      />

      <MobileTableOfContents items={toc} />

      <Prerequisites items={content.getItems(lesson.prerequisites)} />

      <div className={proseClassName}>
        <MDXContent code={lesson.body} components={mdxComponents} />
      </div>

      <RelatedContent
        related={content.getItems(lesson.related)}
        referencedBy={content.getBacklinks(lesson.id)}
        concepts={lesson.concepts.flatMap((id) => content.getConcept(id) ?? [])}
      />

      <PageFeedback
        id={lesson.id}
        title={lesson.title}
        path={lessonHref(lesson)}
      />

      <ItemPager
        label="Previous and next lessons"
        previous={toTarget(previous)}
        next={toTarget(next)}
      />
    </ContentLayout>
  );
}
