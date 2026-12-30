"use client";

import { useState } from "react";
import { Brain, Eye, Lightbulb } from "lucide-react";

import { Button } from "@/components/ui/button";

import { useThinkFirstEnabled } from "./think-first-store";

// <ThinkFirst question="…" hints={["…"]}>solution</ThinkFirst> in MDX.
// Pauses the reader with a question and optional hints before revealing the
// solution. When the reader turns prompts off, the solution shows directly.
export function ThinkFirst({
  question,
  hints = [],
  children,
}: {
  question: string;
  hints?: string[];
  children: React.ReactNode;
}) {
  const enabled = useThinkFirstEnabled();
  const [hintsShown, setHintsShown] = useState(0);
  const [revealed, setRevealed] = useState(false);

  if (!enabled || revealed) return <>{children}</>;

  return (
    <div className="not-prose my-8 rounded-lg border border-dashed border-primary/50 p-5">
      <p className="flex items-center gap-2 text-sm font-semibold text-primary">
        <Brain aria-hidden="true" className="size-4" />
        Think first
      </p>
      <p className="mt-2 text-lg font-medium text-foreground">{question}</p>

      {hintsShown > 0 && (
        <ol className="mt-4 flex flex-col gap-2 text-base text-foreground">
          {hints.slice(0, hintsShown).map((hint, index) => (
            <li key={hint} className="flex gap-2">
              <Lightbulb
                aria-hidden="true"
                className="mt-1 size-4 shrink-0 text-callout-tip"
              />
              <span>
                <span className="sr-only">Hint {index + 1}: </span>
                {hint}
              </span>
            </li>
          ))}
        </ol>
      )}

      <div className="mt-5 flex flex-wrap gap-2">
        {hintsShown < hints.length && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => setHintsShown((count) => count + 1)}
          >
            <Lightbulb aria-hidden="true" />
            Show hint {hintsShown + 1} of {hints.length}
          </Button>
        )}
        <Button size="sm" onClick={() => setRevealed(true)}>
          <Eye aria-hidden="true" />
          Reveal the answer
        </Button>
      </div>

      {/* The solution stays in the HTML for search engines, hidden until revealed. */}
      <div hidden>{children}</div>
    </div>
  );
}
