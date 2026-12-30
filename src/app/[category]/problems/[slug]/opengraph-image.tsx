import { content, difficultyLabel } from "@/lib/content";
import { ogContentType, ogSize, renderOgImage } from "@/lib/seo/og-image";

export { generateStaticParams } from "./page";

export const alt = "Interview problem preview";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;
  const problem = content.getProblem(category, slug);
  return renderOgImage({
    label: problem
      ? `Interview problem · ${difficultyLabel(problem.difficulty)}`
      : "Interview problem",
    title: problem?.title ?? "Page not found",
    description: problem?.summary,
  });
}
