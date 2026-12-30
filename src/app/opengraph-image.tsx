import { ogContentType, ogSize, renderOgImage } from "@/lib/seo/og-image";
import { siteConfig } from "@/lib/site";

export const alt = siteConfig.name;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({
    label: "System design interview prep",
    title: "Crack system design interviews",
    description:
      "Deep, visual lessons and real problems, with the depth senior and staff loops expect.",
  });
}
