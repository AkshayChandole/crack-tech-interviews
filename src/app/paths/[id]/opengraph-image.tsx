import { content } from "@/lib/content";
import { ogContentType, ogSize, renderOgImage } from "@/lib/seo/og-image";

export { generateStaticParams } from "./page";

export const alt = "Study path preview";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolved = content.getPath((await params).id);
  return renderOgImage({
    label: "Study path",
    title: resolved?.path.title ?? "Page not found",
    description: resolved?.path.description,
  });
}
