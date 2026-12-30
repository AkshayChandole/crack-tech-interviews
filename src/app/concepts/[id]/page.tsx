import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";

import { proseClassName } from "@/components/content-page/content-layout";
import { mdxComponents } from "@/components/mdx/mdx-components";
import { MDXContent } from "@/components/mdx/mdx-content";
import { conceptHref, content, itemHref, lessonHref } from "@/lib/content";
import { pageMetadata } from "@/lib/seo/metadata";

export function generateStaticParams() {
  const params = content.getConcepts().map((concept) => ({ id: concept.id }));
  // Cache Components requires at least one param; see the lesson page.
  return params.length > 0 ? params : [{ id: "no-concepts" }];
}

export async function generateMetadata({
  params,
}: PageProps<"/concepts/[id]">): Promise<Metadata> {
  const concept = content.getConcept((await params).id);
  if (!concept) return { title: "Page not found" };
  return pageMetadata({
    title: concept.term,
    description: concept.definition,
    path: conceptHref(concept.id),
  });
}

export default async function ConceptPage({
  params,
}: PageProps<"/concepts/[id]">) {
  const concept = content.getConcept((await params).id);
  if (!concept) notFound();

  // A concept's lesson may still be a draft; only link to it when visible.
  const lesson = concept.lesson ? content.getItem(concept.lesson) : undefined;
  const usedIn = content.getItemsForConcept(concept.id);

  return (
    <article className="mx-auto flex max-w-3xl flex-col px-4 py-12 sm:px-6 sm:py-16">
      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
        <Link href="/concepts" className="hover:text-foreground">
          Concepts
        </Link>
      </nav>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight">
        {concept.term}
      </h1>
      {concept.aliases.length > 0 && (
        <p className="mt-2 text-sm text-muted-foreground">
          Also known as {concept.aliases.join(", ")}
        </p>
      )}
      <p className="mt-6 rounded-lg bg-brand-subtle p-5 text-lg text-foreground">
        {concept.definition}
      </p>

      <div className={proseClassName}>
        <MDXContent code={concept.body} components={mdxComponents} />
      </div>

      {lesson && (
        <Link
          href={lessonHref(lesson)}
          className="mt-10 flex items-center justify-between gap-4 rounded-lg border p-5 transition-colors hover:border-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          <span>
            <span className="block text-sm text-muted-foreground">
              Covered in depth in
            </span>
            <span className="font-semibold">{lesson.title}</span>
          </span>
          <ArrowRight aria-hidden="true" className="size-5 text-primary" />
        </Link>
      )}

      {usedIn.length > 0 && (
        <section aria-labelledby="used-in-heading" className="mt-10">
          <h2 id="used-in-heading" className="mb-3 font-semibold">
            Used in
          </h2>
          <ul className="flex flex-col gap-1.5">
            {usedIn.map((item) => (
              <li key={item.id}>
                <Link
                  href={itemHref(item)}
                  className="text-link hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
