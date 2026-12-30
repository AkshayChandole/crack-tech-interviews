import { content } from "@/lib/content";
import { ogContentType, ogSize, renderOgImage } from "@/lib/seo/og-image";

export { generateStaticParams } from "./page";

export const alt = "Concept preview";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const concept = content.getConcept((await params).id);
  return renderOgImage({
    label: "Concept",
    title: concept?.term ?? "Page not found",
    description: concept?.definition,
  });
}
