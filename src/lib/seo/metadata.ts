import type { Metadata } from "next";

import { siteConfig } from "@/lib/site";

// Page metadata with a canonical URL and Open Graph / Twitter fields. Relative
// URLs resolve against metadataBase (set in the root layout).
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  modifiedTime,
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  modifiedTime?: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    // A page's openGraph replaces the layout's, so shared fields repeat here.
    openGraph: {
      siteName: siteConfig.name,
      locale: "en_US",
      title,
      description,
      url: path,
      type,
      ...(modifiedTime && { modifiedTime }),
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
