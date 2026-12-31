import type { Metadata } from "next";

import { CodingBrowser } from "@/components/coding/coding-browser";
import type { CodingPatternSummary } from "@/components/coding/coding-filter";
import { CompletedCount } from "@/features/progress/components";
import {
  codingHref,
  codingProblemHref,
  content,
  countLabel,
} from "@/lib/content";
import { pageMetadata } from "@/lib/seo/metadata";

export function generateMetadata(): Metadata {
  const track = content.getCodingTrack();
  return pageMetadata({
    title: `${track.title} problems`,
    description: track.summary,
    path: codingHref,
  });
}

export default function CodingPage() {
  const track = content.getCodingTrack();
  // Strip entries down to what the list needs, keeping MDX out of props.
  const patterns: CodingPatternSummary[] = content
    .getCodingCatalog()
    .map(({ pattern, entries }) => ({
      id: pattern.id,
      title: pattern.title,
      summary: pattern.summary,
      problems: entries.map(({ id, title, difficulty, leetcode, problem }) => ({
        id,
        title,
        href: problem && codingProblemHref(problem.id),
        difficulty,
        leetcode,
        tags: problem?.tags ?? [],
      })),
    }));
  const all = patterns.flatMap((pattern) => pattern.problems);
  const ids = all.flatMap((problem) => (problem.href ? [problem.id] : []));

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-10 px-4 py-12 sm:px-6 sm:py-16">
      <header className="flex flex-col gap-4">
        <h1 className="text-4xl font-semibold tracking-tight">{track.title}</h1>
        <p className="max-w-3xl text-lg text-muted-foreground">
          {track.summary}
        </p>
        <p className="text-sm text-muted-foreground">
          {countLabel(patterns.length, "topic")} ·{" "}
          {countLabel(all.length, "problem")} · {ids.length} written so far ·
          C++ and Python
        </p>
        {ids.length > 0 && <CompletedCount ids={ids} className="max-w-xs" />}
      </header>

      {patterns.length > 0 ? (
        <CodingBrowser patterns={patterns} />
      ) : (
        <p className="rounded-lg border border-dashed p-8 text-center text-muted-foreground">
          Problems are being written. Check back soon.
        </p>
      )}
    </div>
  );
}
