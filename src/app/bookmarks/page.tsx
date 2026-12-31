import type { Metadata } from "next";

import { BookmarksList } from "@/features/progress/components";
import { codingProblemHref, content, itemHref } from "@/lib/content";

export const metadata: Metadata = {
  title: "Bookmarks",
  description: "Lessons and problems you've saved for later.",
  robots: { index: false },
};

export default function BookmarksPage() {
  // Bookmarks live in the browser, so the page gets every visible item and
  // the client shows the saved ones.
  const items = [
    ...content.getCategories().flatMap((category) =>
      [
        ...content.getLessons(category.id),
        ...content.getProblems(category.id),
      ].map((item) => ({
        id: item.id,
        title: item.title,
        href: itemHref(item),
        type: item.type,
      })),
    ),
    ...content.getCodingProblems().map((problem) => ({
      id: problem.id,
      title: problem.title,
      href: codingProblemHref(problem.id),
      type: problem.type,
    })),
  ];

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-8 px-4 py-12 sm:px-6 sm:py-16">
      <header className="flex flex-col gap-3">
        <h1 className="text-4xl font-semibold tracking-tight">Bookmarks</h1>
        <p className="text-muted-foreground">
          Saved in this browser. They aren&apos;t synced across devices yet.
        </p>
      </header>
      <BookmarksList items={items} />
    </div>
  );
}
