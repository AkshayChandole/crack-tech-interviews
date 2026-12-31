import { ReadingProgress } from "@/components/lesson/reading-progress";

import { NavDrawer } from "./nav-drawer";

export const proseClassName =
  "prose prose-lg mt-8 max-w-none prose-tokens prose-headings:scroll-mt-28 prose-code:rounded-md prose-code:bg-muted prose-code:px-1.5 prose-code:py-0.5 prose-code:font-normal prose-code:before:content-none prose-code:after:content-none";

// Three-column reading layout shared by lessons and problems: left navigation
// (a drawer below lg), the article, and a right rail (xl and up).
export function ContentLayout({
  sidebar,
  drawerLabel,
  drawerTitle,
  rightRail,
  children,
}: {
  sidebar: React.ReactNode;
  drawerLabel: string;
  drawerTitle: string;
  rightRail: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)] gap-10 px-4 sm:px-6 lg:grid-cols-[16rem_minmax(0,1fr)] xl:grid-cols-[16rem_minmax(0,1fr)_14rem]">
      <ReadingProgress targetId="content-article" />

      {/* Sticky below the 3.5rem header; scrolls on its own when long. */}
      <aside className="sticky top-14 hidden h-[calc(100svh-3.5rem)] overflow-y-auto py-10 lg:block">
        {sidebar}
      </aside>

      <article
        id="content-article"
        className="mx-auto w-full max-w-3xl py-10 sm:py-14"
      >
        <div className="mb-6 lg:hidden">
          <NavDrawer label={drawerLabel} title={drawerTitle}>
            {sidebar}
          </NavDrawer>
        </div>
        {children}
      </article>

      <aside className="sticky top-14 hidden h-[calc(100svh-3.5rem)] overflow-y-auto py-14 xl:block">
        {rightRail}
      </aside>
    </div>
  );
}
