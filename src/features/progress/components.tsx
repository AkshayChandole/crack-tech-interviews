"use client";

import Link from "next/link";
import { Bookmark, BookmarkCheck, Check, CircleCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { itemTypeLabel } from "@/lib/content/labels";
import { cn } from "@/lib/utils";

import { countCompleted } from "./state";
import { useProgress } from "./store";

// "Mark complete" and "Bookmark" toggles for a lesson or problem.
export function ProgressActions({ id }: { id: string }) {
  const { state, setCompleted, setBookmarked } = useProgress();
  const completed = id in state.completed;
  const bookmarked = id in state.bookmarked;
  return (
    <div className="flex flex-wrap gap-2">
      <Button
        variant={completed ? "secondary" : "outline"}
        size="sm"
        aria-pressed={completed}
        onClick={() => setCompleted(id, !completed)}
      >
        {completed ? (
          <CircleCheck aria-hidden="true" className="text-primary" />
        ) : (
          <Check aria-hidden="true" />
        )}
        {completed ? "Completed" : "Mark complete"}
      </Button>
      <Button
        variant={bookmarked ? "secondary" : "outline"}
        size="sm"
        aria-pressed={bookmarked}
        onClick={() => setBookmarked(id, !bookmarked)}
      >
        {bookmarked ? (
          <BookmarkCheck aria-hidden="true" className="text-primary" />
        ) : (
          <Bookmark aria-hidden="true" />
        )}
        {bookmarked ? "Bookmarked" : "Bookmark"}
      </Button>
    </div>
  );
}

// Checkmark next to a completed item in navigation.
export function CompletionMark({ id }: { id: string }) {
  const { state } = useProgress();
  if (!(id in state.completed)) return null;
  return (
    <>
      <CircleCheck
        aria-hidden="true"
        className="ml-auto size-4 shrink-0 text-primary"
      />
      <span className="sr-only"> (completed)</span>
    </>
  );
}

// "2 of 5 complete" with a thin bar, for modules and paths.
export function CompletedCount({
  ids,
  className,
}: {
  ids: string[];
  className?: string;
}) {
  const { state } = useProgress();
  const done = countCompleted(state, ids);
  if (ids.length === 0) return null;
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <span className="text-xs text-muted-foreground">
        {done} of {ids.length} complete
      </span>
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={ids.length}
        aria-valuenow={done}
        aria-label="Completed"
        className="h-1 overflow-hidden rounded-full bg-muted"
      >
        <div
          className="h-full rounded-full bg-primary transition-[width]"
          style={{ width: `${(done / ids.length) * 100}%` }}
        />
      </div>
    </div>
  );
}

export interface BookmarkableItem {
  id: string;
  title: string;
  href: string;
  type: "lesson" | "problem" | "coding-problem";
}

// Bookmarked items, newest first.
export function BookmarksList({ items }: { items: BookmarkableItem[] }) {
  const { state, setBookmarked } = useProgress();
  const bookmarked = items
    .filter((item) => item.id in state.bookmarked)
    .sort((a, b) =>
      state.bookmarked[b.id].localeCompare(state.bookmarked[a.id]),
    );

  if (bookmarked.length === 0) {
    return (
      <p className="rounded-lg border border-dashed p-8 text-center text-muted-foreground">
        No bookmarks yet. Use the Bookmark button on any lesson or problem to
        save it here.
      </p>
    );
  }

  return (
    <ul className="flex flex-col gap-2">
      {bookmarked.map((item) => (
        <li
          key={item.id}
          className="flex items-center justify-between gap-4 rounded-lg border p-4"
        >
          <span className="flex flex-col">
            <Link
              href={item.href}
              className="font-medium hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              {item.title}
            </Link>
            <span className="text-xs text-muted-foreground">
              {itemTypeLabel(item.type)} · saved {state.bookmarked[item.id]}
            </span>
          </span>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setBookmarked(item.id, false)}
          >
            Remove
          </Button>
        </li>
      ))}
    </ul>
  );
}
