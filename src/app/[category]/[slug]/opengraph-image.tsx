import { content, difficultyLabel } from "@/lib/content";
import { ogContentType, ogSize, renderOgImage } from "@/lib/seo/og-image";

export { generateStaticParams } from "./page";

export const alt = "Lesson preview";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;
  const lesson = content.getLesson(category, slug);
  return renderOgImage({
    label: lesson ? `Lesson · ${difficultyLabel(lesson.difficulty)}` : "Lesson",
    title: lesson?.title ?? "Page not found",
    description: lesson?.summary,
  });
}
