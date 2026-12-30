import type { Metadata } from "next";
import Link from "next/link";
import { Route } from "lucide-react";

import { content, countLabel, pathHref } from "@/lib/content";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Paths",
  description:
    "Curated study paths through lessons and problems, ordered for a specific interview goal.",
  path: "/paths",
});

export default function PathsPage() {
  const paths = content
    .getPaths()
    .flatMap((path) => content.getPath(path.id) ?? []);

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-10 px-4 py-12 sm:px-6 sm:py-16">
      <header className="flex max-w-3xl flex-col gap-3">
        <h1 className="text-4xl font-semibold tracking-tight">Paths</h1>
        <p className="text-lg text-muted-foreground">
          Curated routes through lessons and problems, in the order that gets
          you ready fastest for a specific goal.
        </p>
      </header>

      {paths.length > 0 ? (
        <ul className="grid gap-4 sm:grid-cols-2">
          {paths.map(({ path, groups }) => {
            const itemCount = groups.reduce(
              (sum, group) => sum + group.items.length,
              0,
            );
            return (
              <li key={path.id}>
                <Link
                  href={pathHref(path.id)}
                  className="group flex h-full flex-col gap-3 rounded-lg border p-5 transition-colors hover:border-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                >
                  <Route aria-hidden="true" className="size-5 text-primary" />
                  <h2 className="text-lg font-semibold tracking-tight group-hover:text-primary">
                    {path.title}
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    {path.description}
                  </p>
                  <p className="mt-auto text-xs text-muted-foreground">
                    {path.audience} · {countLabel(groups.length, "stage")} ·{" "}
                    {countLabel(itemCount, "item")}
                  </p>
                </Link>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="rounded-lg border border-dashed p-8 text-center text-muted-foreground">
          Paths are being written. Check back soon.
        </p>
      )}
    </div>
  );
}
