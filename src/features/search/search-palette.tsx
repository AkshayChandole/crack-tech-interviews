"use client";

import { useEffect, useId, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { BookOpen, Code, Lightbulb, Puzzle, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

import {
  createSearchIndex,
  search,
  type SearchDocument,
  type SearchResult,
} from "./search";

const typeIcons = {
  lesson: BookOpen,
  problem: Puzzle,
  "coding-problem": Code,
  concept: Lightbulb,
};
const typeLabels = {
  lesson: "Lesson",
  problem: "Problem",
  "coding-problem": "Coding problem",
  concept: "Concept",
};

// The index downloads the first time the palette opens, then stays in memory.
let indexPromise: Promise<ReturnType<typeof createSearchIndex>> | undefined;
function loadIndex() {
  indexPromise ??= fetch("/search-index.json")
    .then((response) => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.json() as Promise<SearchDocument[]>;
    })
    .then(createSearchIndex)
    .catch((error) => {
      indexPromise = undefined; // Allow a retry on the next open.
      throw error;
    });
  return indexPromise;
}

const noop = () => () => {};
function useIsMac() {
  return useSyncExternalStore(
    noop,
    () => /Mac|iPhone|iPad/.test(navigator.platform),
    () => true,
  );
}

// ⌘K / Ctrl+K search across lessons, problems, and concepts.
export function SearchPalette() {
  const router = useRouter();
  const isMac = useIsMac();
  const listId = useId();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [index, setIndex] = useState<Awaited<ReturnType<typeof loadIndex>>>();
  const [failed, setFailed] = useState(false);
  const status = index ? "ready" : failed ? "error" : "loading";
  // Derived, so a query typed before the index finished loading still gets
  // results once it arrives.
  const results: SearchResult[] = index ? search(index, query) : [];

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Load the index the first time the palette opens (by click or shortcut).
  useEffect(() => {
    if (!open || index) return;
    let cancelled = false;
    loadIndex()
      .then((loaded) => !cancelled && setIndex(loaded))
      .catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
    };
  }, [open, index]);

  const openChange = (next: boolean) => {
    setOpen(next);
    setFailed(false);
    if (!next) {
      setQuery("");
      setActive(0);
    }
  };

  const update = (value: string) => {
    setQuery(value);
    setActive(0);
  };

  const go = (result: SearchResult) => {
    openChange(false);
    router.push(result.href);
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((index) => Math.min(results.length - 1, index + 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((index) => Math.max(0, index - 1));
    } else if (event.key === "Enter" && results[active]) {
      event.preventDefault();
      go(results[active]);
    }
  };

  const optionId = (index: number) => `${listId}-option-${index}`;

  return (
    <>
      <Button
        variant="outline"
        size="sm"
        onClick={() => openChange(true)}
        aria-label="Search"
        className="text-muted-foreground"
      >
        <Search aria-hidden="true" />
        <span className="hidden lg:inline">Search</span>
        <kbd className="ml-2 hidden rounded border bg-muted px-1.5 font-mono text-[0.7rem] lg:inline">
          {isMac ? "⌘K" : "Ctrl K"}
        </kbd>
      </Button>

      <Dialog open={open} onOpenChange={openChange}>
        <DialogContent
          showCloseButton={false}
          className="top-[15%] translate-y-0 gap-0 overflow-hidden p-0 sm:max-w-xl"
        >
          <DialogTitle className="sr-only">Search</DialogTitle>
          <DialogDescription className="sr-only">
            Search lessons, problems, and concepts. Use the arrow keys to move
            through results and Enter to open one.
          </DialogDescription>
          <div className="flex items-center gap-2 border-b px-4">
            <Search
              aria-hidden="true"
              className="size-4 text-muted-foreground"
            />
            <input
              autoFocus
              role="combobox"
              aria-expanded={results.length > 0}
              aria-controls={listId}
              aria-autocomplete="list"
              aria-activedescendant={
                results.length > 0 ? optionId(active) : undefined
              }
              aria-label="Search"
              placeholder="Search lessons, problems, and concepts"
              value={query}
              onChange={(event) => update(event.target.value)}
              onKeyDown={onKeyDown}
              className="h-12 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground"
            />
          </div>

          <div className="max-h-[50svh] overflow-y-auto p-2">
            {status === "loading" && (
              <p className="p-4 text-sm text-muted-foreground">Loading…</p>
            )}
            {status === "error" && (
              <p className="p-4 text-sm text-destructive">
                Search couldn&apos;t load. Close and try again.
              </p>
            )}
            {status === "ready" && query.trim() && results.length === 0 && (
              <p className="p-4 text-sm text-muted-foreground">
                No results for “{query}”.
              </p>
            )}
            {status === "ready" && !query.trim() && (
              <p className="p-4 text-sm text-muted-foreground">
                Type to search lessons, problems, and concepts.
              </p>
            )}
            <ul id={listId} role="listbox" aria-label="Results">
              {results.map((result, index) => {
                const Icon = typeIcons[result.type];
                return (
                  <li
                    key={`${result.type}:${result.id}`}
                    id={optionId(index)}
                    role="option"
                    aria-selected={index === active}
                    onMouseMove={() => setActive(index)}
                    onClick={() => go(result)}
                    className={cn(
                      "flex cursor-pointer items-start gap-3 rounded-md px-3 py-2.5",
                      index === active && "bg-muted",
                    )}
                  >
                    <Icon
                      aria-hidden="true"
                      className="mt-0.5 size-4 shrink-0 text-primary"
                    />
                    <span className="flex min-w-0 flex-col">
                      <span className="font-medium">{result.title}</span>
                      <span className="truncate text-sm text-muted-foreground">
                        {typeLabels[result.type]} · {result.summary}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
