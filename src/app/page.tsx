import Link from "next/link";
import { ArrowRight, Brain, Layers, Workflow } from "lucide-react";

import { ProblemCard } from "@/components/problem/problem-card";
import { ScenarioPlayer } from "@/components/scenario/scenario-player";
import { Button } from "@/components/ui/button";
import {
  categoryHref,
  codingPatternHref,
  content,
  countLabel,
  lessonHref,
  problemsHref,
} from "@/lib/content";
import { toProblemSummary } from "@/lib/content/summaries";
import { compileScenario } from "@/lib/scenarios/engine";

const CATEGORY = "system-design";
const HERO_SCENARIO = "lb-round-robin";

const features = [
  {
    icon: Workflow,
    title: "See systems move",
    body: "Step through animated scenarios: requests flowing, servers failing, traffic rerouting. Then zoom into the diagrams.",
  },
  {
    icon: Layers,
    title: "Depth for senior and staff loops",
    body: "Every lesson covers trade-offs and failure modes, and every problem shows what a staff-level answer adds.",
  },
  {
    icon: Brain,
    title: "Practice, not just reading",
    body: "Problems pause you with think-first prompts and hints before revealing the answer, following a 45-minute interview timeline.",
  },
];

export default function Home() {
  const category = content.getCategory(CATEGORY);
  const scenario = content.getScenario(HERO_SCENARIO);
  const tree = content.getModuleTree(CATEGORY);
  const firstLesson = tree[0]?.lessons[0];
  const problems = content.getProblems(CATEGORY).map(toProblemSummary);
  const codingPatterns = content.getCodingPatterns();
  // The full planned curriculum, including modules whose lessons aren't
  // published yet.
  const modules = (category?.modules ?? []).flatMap(
    (id) => content.getModule(id) ?? [],
  );
  const visibleLessons = new Map(
    tree.map(({ module: mod, lessons }) => [mod.id, lessons.length]),
  );

  return (
    <div className="flex flex-col">
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1fr_1.1fr]">
        <div className="flex flex-col gap-6">
          <p className="text-sm font-medium text-primary">
            System design interview prep
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            Understand systems deeply enough to design them live
          </h1>
          <p className="text-lg text-muted-foreground">
            Visual, in-depth lessons and real interview problems for senior and
            staff engineers. Built for understanding, not memorization.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button size="lg" asChild>
              <Link
                href={
                  firstLesson ? lessonHref(firstLesson) : categoryHref(CATEGORY)
                }
              >
                Start learning
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href={problemsHref(CATEGORY)}>Browse problems</Link>
            </Button>
          </div>
        </div>
        {scenario && (
          <ScenarioPlayer
            title={scenario.title}
            nodes={scenario.nodes}
            edges={scenario.edges}
            frames={compileScenario(scenario)}
            autoPlay
            loop
          />
        )}
      </section>

      <section
        aria-labelledby="features-heading"
        className="border-y bg-muted/40"
      >
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <h2 id="features-heading" className="sr-only">
            Why CrackTechInterviews
          </h2>
          <ul className="grid gap-8 md:grid-cols-3">
            {features.map(({ icon: Icon, title, body }) => (
              <li key={title} className="flex flex-col gap-3">
                <Icon aria-hidden="true" className="size-6 text-primary" />
                <h3 className="text-lg font-semibold tracking-tight">
                  {title}
                </h3>
                <p className="text-muted-foreground">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {modules.length > 0 && (
        <section
          aria-labelledby="curriculum-heading"
          className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-16 sm:px-6"
        >
          <div className="flex flex-col gap-2">
            <h2
              id="curriculum-heading"
              className="text-2xl font-semibold tracking-tight"
            >
              The {category?.title.toLowerCase()} curriculum
            </h2>
            <p className="text-muted-foreground">{category?.summary}</p>
          </div>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {modules.map((mod, index) => {
              const count = visibleLessons.get(mod.id) ?? 0;
              return (
                <li
                  key={mod.id}
                  className="flex flex-col gap-2 rounded-lg border p-5"
                >
                  <span className="font-mono text-xs text-muted-foreground">
                    Module {index + 1}
                  </span>
                  <h3 className="font-semibold tracking-tight">{mod.title}</h3>
                  <p className="text-sm text-muted-foreground">{mod.summary}</p>
                  <span className="mt-auto text-xs text-muted-foreground">
                    {count > 0 ? countLabel(count, "lesson") : "Coming soon"}
                  </span>
                </li>
              );
            })}
          </ol>
        </section>
      )}

      {problems.length > 0 && (
        <section
          aria-labelledby="problems-heading"
          className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 pb-16 sm:px-6"
        >
          <h2
            id="problems-heading"
            className="text-2xl font-semibold tracking-tight"
          >
            Practice on real interview problems
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {problems.slice(0, 3).map((problem) => (
              <li key={problem.id}>
                <ProblemCard problem={problem} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {codingPatterns.length > 0 && (
        <section
          aria-labelledby="coding-heading"
          className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 pb-16 sm:px-6"
        >
          <div className="flex flex-col gap-2">
            <h2
              id="coding-heading"
              className="text-2xl font-semibold tracking-tight"
            >
              Coding problems, pattern by pattern
            </h2>
            <p className="text-muted-foreground">
              {content.getCodingTrack().summary}
            </p>
          </div>
          <ul className="flex flex-wrap gap-2">
            {codingPatterns.map(({ pattern, problems: list }) => (
              <li key={pattern.id}>
                <Link
                  href={codingPatternHref(pattern.id)}
                  className="inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 font-medium transition-colors hover:border-primary hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                >
                  {pattern.title}
                  <span className="text-sm font-normal text-muted-foreground">
                    {countLabel(list.length, "problem")}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="border-t bg-brand-subtle">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-4 px-4 py-14 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <h2 className="text-2xl font-semibold tracking-tight">
            Ready for your next loop?
          </h2>
          <Button size="lg" asChild>
            <Link href={categoryHref(CATEGORY)}>
              Explore System Design
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
