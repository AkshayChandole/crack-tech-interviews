import Link from "next/link";

import { statusLabel } from "@/lib/content";

export interface Crumb {
  label: string;
  href?: string;
}

// Breadcrumb, title, summary, and metadata pills for lesson and problem pages.
export function ItemHeader({
  crumbs,
  title,
  summary,
  status,
  pills,
  meta,
  children,
}: {
  crumbs: Crumb[];
  title: string;
  summary: string;
  status: "draft" | "in-review" | "published";
  pills: string[];
  meta?: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="flex flex-col gap-4 border-b pb-8">
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
          {crumbs.map((crumb, index) => (
            <li key={crumb.label} className="flex items-center gap-1.5">
              {index > 0 && <span aria-hidden="true">›</span>}
              {crumb.href ? (
                <Link href={crumb.href} className="hover:text-foreground">
                  {crumb.label}
                </Link>
              ) : (
                crumb.label
              )}
            </li>
          ))}
        </ol>
      </nav>

      <div className="flex flex-col gap-3">
        <h1 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          {title}
        </h1>
        <p className="text-lg text-muted-foreground">{summary}</p>
      </div>

      <ul className="flex flex-wrap items-center gap-2 text-sm">
        {status !== "published" && (
          <li className="rounded-md bg-brand-subtle px-2 py-0.5 font-medium text-brand-subtle-foreground">
            {statusLabel(status)}
          </li>
        )}
        {pills.map((pill) => (
          <li
            key={pill}
            className="rounded-md bg-secondary px-2 py-0.5 text-secondary-foreground"
          >
            {pill}
          </li>
        ))}
        {meta && <li className="text-muted-foreground">{meta}</li>}
      </ul>

      {children}
    </header>
  );
}
