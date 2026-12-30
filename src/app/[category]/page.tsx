import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, Route } from "lucide-react";

import { ProblemCard } from "@/components/problem/problem-card";
import { CompletedCount } from "@/features/progress/components";
import {
  categoryHref,
  content,
  countLabel,
  lessonHref,
  pathHref,
  problemsHref,
} from "@/lib/content";
import { toProblemSummary } from "@/lib/content/summaries";
import { pageMetadata } from "@/lib/seo/metadata";

export function generateStaticParams() {
  return content.getCategories().map((category) => ({ category: category.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[category]">): Promise<Metadata> {
  const category = content.getCategory((await params).category);
  if (!category) return { title: "Page not found" };
  return pageMetadata({
    title: category.title,
    description: category.summary,
    path: categoryHref(category.id),
  });
}

export default async function CategoryPage({
  params,
}: PageProps<"/[category]">) {
  const category = content.getCategory((await params).category);
  if (!category) notFound();

  const tree = content.getModuleTree(category.id);
  const problems = content.getProblems(category.id).map(toProblemSummary);
  const lessonCount = tree.reduce(
    (sum, { lessons }) => sum + lessons.length,
    0,
  );
  const featuredPath = content.getPaths()[0];

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-16 px-4 py-12 sm:px-6 sm:py-16">
      <header className="flex max-w-3xl flex-col gap-4">
        <h1 className="text-4xl font-semibold tracking-tight">
          {category.title}
        </h1>
        <p className="text-lg text-muted-foreground">{category.summary}</p>
        <p className="text-sm text-muted-foreground">
          {countLabel(tree.length, "module")} ·{" "}
          {countLabel(lessonCount, "lesson")} ·{" "}
          {countLabel(problems.length, "problem")}
        </p>
      </header>

      <section
        aria-labelledby="modules-heading"
        className="flex flex-col gap-6"
      >
        <h2
          id="modules-heading"
          className="text-2xl font-semibold tracking-tight"
        >
          Modules
        </h2>
        {tree.length > 0 ? (
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tree.map(({ module: mod, lessons }, index) => (
              <li key={mod.id}>
                <Link
                  href={lessonHref(lessons[0])}
                  className="group flex h-full flex-col gap-3 rounded-lg border p-5 transition-colors hover:border-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                >
                  <span className="font-mono text-xs text-muted-foreground">
                    Module {index + 1}
                  </span>
                  <h3 className="text-lg font-semibold tracking-tight group-hover:text-primary">
                    {mod.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{mod.summary}</p>
                  <span className="mt-auto flex items-center gap-1.5 text-sm text-muted-foreground">
                    <BookOpen aria-hidden="true" className="size-4" />
                    {countLabel(lessons.length, "lesson")}
                  </span>
                  <CompletedCount ids={lessons.map((lesson) => lesson.id)} />
                </Link>
              </li>
            ))}
          </ol>
        ) : (
          <p className="rounded-lg border border-dashed p-8 text-center text-muted-foreground">
            Lessons are being written. Check back soon.
          </p>
        )}
      </section>

      {featuredPath && (
        <section
          aria-labelledby="path-heading"
          className="flex flex-col gap-4 rounded-lg bg-brand-subtle p-6 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex flex-col gap-2">
            <p className="flex items-center gap-2 text-sm font-medium text-brand-subtle-foreground">
              <Route aria-hidden="true" className="size-4" />
              Featured path
            </p>
            <h2
              id="path-heading"
              className="text-xl font-semibold tracking-tight"
            >
              {featuredPath.title}
            </h2>
            <p className="text-sm text-foreground">
              {featuredPath.description}
            </p>
          </div>
          <Link
            href={pathHref(featuredPath.id)}
            className="flex shrink-0 items-center gap-1 text-sm font-medium text-link hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            Start the path
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </section>
      )}

      <section
        aria-labelledby="problems-heading"
        className="flex flex-col gap-6"
      >
        <div className="flex items-end justify-between gap-4">
          <h2
            id="problems-heading"
            className="text-2xl font-semibold tracking-tight"
          >
            Problems
          </h2>
          <Link
            href={problemsHref(category.id)}
            className="flex items-center gap-1 text-sm font-medium text-link hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            All problems
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        {problems.length > 0 ? (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {problems.slice(0, 6).map((problem) => (
              <li key={problem.id}>
                <ProblemCard problem={problem} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="rounded-lg border border-dashed p-8 text-center text-muted-foreground">
            Problems are being written. Check back soon.
          </p>
        )}
      </section>
    </div>
  );
}
