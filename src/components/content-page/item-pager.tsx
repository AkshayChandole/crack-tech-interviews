import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";

export interface PagerTarget {
  title: string;
  href: string;
}

function PagerLink({
  target,
  direction,
}: {
  target: PagerTarget;
  direction: "previous" | "next";
}) {
  const isNext = direction === "next";
  return (
    <Link
      href={target.href}
      rel={isNext ? "next" : "prev"}
      className={cn(
        "group flex flex-col gap-1 rounded-lg border p-4 transition-colors hover:border-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
        isNext && "items-end text-right sm:col-start-2",
      )}
    >
      <span className="flex items-center gap-1 text-sm text-muted-foreground">
        {!isNext && <ArrowLeft aria-hidden="true" className="size-4" />}
        {isNext ? "Next" : "Previous"}
        {isNext && <ArrowRight aria-hidden="true" className="size-4" />}
      </span>
      <span className="font-medium group-hover:text-primary">
        {target.title}
      </span>
    </Link>
  );
}

export function ItemPager({
  label,
  previous,
  next,
}: {
  label: string;
  previous?: PagerTarget;
  next?: PagerTarget;
}) {
  if (!previous && !next) return null;
  return (
    <nav
      aria-label={label}
      className="mt-12 grid gap-4 border-t pt-8 sm:grid-cols-2"
    >
      {previous && <PagerLink target={previous} direction="previous" />}
      {next && <PagerLink target={next} direction="next" />}
    </nav>
  );
}
