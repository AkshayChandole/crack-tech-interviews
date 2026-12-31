"use client";

import { useId, useState } from "react";
import { Check, Code, Copy } from "lucide-react";

import { useThinkFirstEnabled } from "@/components/problem/think-first-store";
import { Button } from "@/components/ui/button";
import { codeLanguageLabel } from "@/lib/content/labels";
import { type CodeLanguage, codeLanguages } from "@/lib/content/coding";
import { cn } from "@/lib/utils";

import { setCodeLanguage, useCodeLanguage } from "./code-language-store";

export interface ApproachCode {
  id: string;
  name: string;
  time: string;
  space: string;
  code: Record<CodeLanguage, { source: string; html: string }>;
}

// <Solution approach="optimal" /> in coding problem MDX. Shows the approach's
// tested C++ and Python files (highlighted at build time) as tabs; the chosen
// language applies to every code block. With think-first prompts on, the code
// starts collapsed so readers can try writing it first.
export function SolutionCode({ approach }: { approach: ApproachCode }) {
  const id = useId();
  const language = useCodeLanguage();
  const thinkFirst = useThinkFirstEnabled();
  const [revealed, setRevealed] = useState(false);
  const [copied, setCopied] = useState(false);
  const collapsed = thinkFirst && !revealed;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(approach.code[language].source);
    } catch {
      return; // Clipboard access denied (e.g. insecure context).
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Arrow keys move between tabs (WAI-ARIA tabs pattern).
  const onTabKeyDown = (event: React.KeyboardEvent) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const step = event.key === "ArrowRight" ? 1 : -1;
    const index = codeLanguages.indexOf(language);
    const next =
      codeLanguages[
        (index + step + codeLanguages.length) % codeLanguages.length
      ];
    setCodeLanguage(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  };

  return (
    <figure
      aria-label={`${approach.name} solution`}
      className="not-prose my-8 overflow-hidden rounded-lg border bg-muted"
    >
      <figcaption className="flex flex-wrap items-center justify-between gap-2 border-b px-2 py-1.5">
        {collapsed ? (
          <span className="px-2 text-sm font-medium">{approach.name}</span>
        ) : (
          <div role="tablist" aria-label="Language" className="flex gap-1">
            {codeLanguages.map((option) => {
              const selected = option === language;
              return (
                <button
                  key={option}
                  id={`${id}-tab-${option}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`${id}-panel-${option}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setCodeLanguage(option)}
                  onKeyDown={onTabKeyDown}
                  className={cn(
                    "rounded-md px-2.5 py-1 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                    selected
                      ? "bg-background text-foreground shadow-xs"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {codeLanguageLabel(option)}
                </button>
              );
            })}
          </div>
        )}

        <div className="flex items-center gap-2">
          <span className="font-mono text-xs text-muted-foreground">
            <span className="sr-only">Time complexity </span>
            <span aria-hidden="true">Time </span>
            {approach.time}
            <span aria-hidden="true"> · </span>
            <span className="sr-only">, space complexity </span>
            <span aria-hidden="true">Space </span>
            {approach.space}
          </span>
          {!collapsed && (
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={copy}
              aria-label={copied ? "Copied" : "Copy code"}
              title={copied ? "Copied" : "Copy code"}
            >
              {copied ? (
                <Check aria-hidden="true" className="text-primary" />
              ) : (
                <Copy aria-hidden="true" />
              )}
            </Button>
          )}
        </div>
      </figcaption>

      {collapsed && (
        <div className="flex flex-col items-start gap-3 p-4 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>Try writing it yourself before you look.</p>
          <Button size="sm" variant="outline" onClick={() => setRevealed(true)}>
            <Code aria-hidden="true" />
            Show code
          </Button>
        </div>
      )}

      {/* Both languages stay in the HTML for search engines and no-JS readers. */}
      {codeLanguages.map((option) => (
        <div
          key={option}
          id={`${id}-panel-${option}`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${option}`}
          hidden={collapsed || option !== language}
          className="[&_pre]:overflow-x-auto [&_pre]:p-4 [&_pre]:font-mono [&_pre]:text-sm [&_pre]:leading-relaxed"
          dangerouslySetInnerHTML={{ __html: approach.code[option].html }}
        />
      ))}

      <span className="sr-only" aria-live="polite">
        {copied ? "Copied to clipboard" : ""}
      </span>
    </figure>
  );
}
