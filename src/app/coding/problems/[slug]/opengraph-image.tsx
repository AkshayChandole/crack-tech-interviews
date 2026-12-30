import { codingDifficultyLabel, content } from "@/lib/content";
import { ogContentType, ogSize, renderOgImage } from "@/lib/seo/og-image";

export { generateStaticParams } from "./page";

export const alt = "Coding problem preview";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const problem = content.getCodingProblem(slug);
  return renderOgImage({
    label: problem
      ? `Coding problem · ${codingDifficultyLabel(problem.difficulty)} · C++ and Python`
      : "Coding problem",
    title: problem?.title ?? "Page not found",
    description: problem?.summary,
  });
}
