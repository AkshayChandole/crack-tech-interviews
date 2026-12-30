import type { MetadataRoute } from "next";

import { content } from "@/lib/content";
import { buildSitemap } from "@/lib/seo/sitemap";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return buildSitemap(content, siteConfig.url);
}
