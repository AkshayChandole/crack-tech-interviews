"use client";

import { useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Replaces <pre> in MDX. Shiki has already highlighted the code at build time;
// this adds a language label and a copy button.
export function CodeBlock({
  className,
  children,
  ...props
}: React.ComponentProps<"pre"> & { "data-language"?: string }) {
  const preRef = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);
  const language = props["data-language"];

  const copy = async () => {
    const text = preRef.current?.innerText ?? "";
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      return; // Clipboard access denied (e.g. insecure context); leave as is.
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <figure className="not-prose group my-8 overflow-hidden rounded-lg border bg-muted">
      <figcaption className="flex items-center justify-between border-b px-4 py-1.5">
        <span className="font-mono text-xs text-muted-foreground">
          {language && language !== "text" ? language : "code"}
        </span>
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
      </figcaption>
      <pre
        ref={preRef}
        {...props}
        className={cn(
          "overflow-x-auto p-4 font-mono text-sm leading-relaxed",
          className,
        )}
      >
        {children}
      </pre>
      {/* Announces the copy result to screen readers. */}
      <span className="sr-only" aria-live="polite">
        {copied ? "Copied to clipboard" : ""}
      </span>
    </figure>
  );
}
