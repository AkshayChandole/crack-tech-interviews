import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CompletedCount } from "@/features/progress/components";
import {
  content,
  difficultyLabel,
  itemHref,
  pathHref,
  readingTimeLabel,
} from "@/lib/content";
import { pageMetadata } from "@/lib/seo/metadata";

export function generateStaticParams() {
  const params = content.getPaths().map((path) => ({ id: path.id }));
  // Cache Components requires at least one param; see the lesson page.
  return params.length > 0 ? params : [{ id: "no-paths" }];
}

export async function generateMetadata({
  params,
}: PageProps<"/paths/[id]">): Promise<Metadata> {
  const resolved = content.getPath((await params).id);
  if (!resolved) return { title: "Page not found" };
  return pageMetadata({
    title: resolved.path.title,
    description: resolved.path.description,
    path: pathHref(resolved.path.id),
  });
}

export default async function PathPage({ params }: PageProps<"/paths/[id]">) {
  const resolved = content.getPath((await params).id);
  if (!resolved) notFound();
  const { path, groups } = resolved;
  // Items are numbered continuously across stages.
  const offsets = groups.map((_, index) =>
    groups.slice(0, index).reduce((sum, g) => sum + g.items.length, 0),
  );

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-10 px-4 py-12 sm:px-6 sm:py-16">
      <header className="flex flex-col gap-3">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <Link href="/paths" className="hover:text-foreground">
            Paths
          </Link>
        </nav>
        <h1 className="text-4xl font-semibold tracking-tight">{path.title}</h1>
        <p className="text-lg text-muted-foreground">{path.description}</p>
        <p className="text-sm text-muted-foreground">For: {path.audience}</p>
        <CompletedCount
          className="mt-2 max-w-sm"
          ids={groups.flatMap((group) => group.items.map((item) => item.id))}
        />
      </header>

      <ol className="flex flex-col gap-8">
        {groups.map((group, groupIndex) => (
          <li key={group.title}>
            <section aria-label={group.title} className="flex flex-col gap-3">
              <h2 className="text-lg font-semibold tracking-tight">
                {group.title}
              </h2>
              {group.items.length > 0 ? (
                <ol className="flex flex-col gap-2">
                  {group.items.map((item, itemIndex) => {
                    const position = offsets[groupIndex] + itemIndex + 1;
                    return (
                      <li key={item.id}>
                        <Link
                          href={itemHref(item)}
                          className="group flex items-start gap-4 rounded-lg border p-4 transition-colors hover:border-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                        >
                          <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-muted font-mono text-xs text-muted-foreground">
                            {position}
                          </span>
                          <span className="flex flex-col gap-1">
                            <span className="font-medium group-hover:text-primary">
                              {item.title}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              {item.type === "lesson"
                                ? `Lesson · ${readingTimeLabel(item.metadata.readingTime)}`
                                : `Problem · ${item.estimatedInterviewTime} min interview`}{" "}
                              · {difficultyLabel(item.difficulty)}
                            </span>
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ol>
              ) : (
                <p className="text-sm text-muted-foreground">
                  Content for this stage is being written.
                </p>
              )}
            </section>
          </li>
        ))}
      </ol>
    </div>
  );
}
