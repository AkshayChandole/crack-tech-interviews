import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProblemsBrowser } from "@/components/problem/problems-browser";
import { content, problemsHref } from "@/lib/content";
import { toProblemSummary } from "@/lib/content/summaries";
import { pageMetadata } from "@/lib/seo/metadata";

export function generateStaticParams() {
  return content.getCategories().map((category) => ({ category: category.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[category]/problems">): Promise<Metadata> {
  const category = content.getCategory((await params).category);
  if (!category) return { title: "Page not found" };
  return pageMetadata({
    title: `${category.title} problems`,
    description: `Real ${category.title.toLowerCase()} interview problems, solved step by step with senior and staff-level depth.`,
    path: problemsHref(category.id),
  });
}

export default async function ProblemsPage({
  params,
}: PageProps<"/[category]/problems">) {
  const category = content.getCategory((await params).category);
  if (!category) notFound();

  const problems = content.getProblems(category.id).map(toProblemSummary);

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-10 px-4 py-12 sm:px-6 sm:py-16">
      <header className="flex max-w-3xl flex-col gap-3">
        <h1 className="text-4xl font-semibold tracking-tight">
          {category.title} problems
        </h1>
        <p className="text-lg text-muted-foreground">
          Real interview problems, each solved in the order you&apos;d present
          it, with the depth a senior or staff answer needs.
        </p>
      </header>
      {problems.length > 0 ? (
        <ProblemsBrowser problems={problems} />
      ) : (
        <p className="rounded-lg border border-dashed p-8 text-center text-muted-foreground">
          Problems are being written. Check back soon.
        </p>
      )}
    </div>
  );
}
