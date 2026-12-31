import { categoryHref, codingHref, problemsHref } from "@/lib/content/urls";

// Absolute site URL for canonical links, the sitemap, and social cards. Set
// NEXT_PUBLIC_SITE_URL in production; Vercel's production URL is the
// fallback, then localhost for development.
function resolveSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return "http://localhost:3000";
}

export const siteConfig = {
  url: resolveSiteUrl().replace(/\/$/, ""),
  name: "CrackTechInterviews",
  description:
    "Deep, visual system design and coding interview preparation for senior and staff engineers.",
  repository: "https://github.com/AkshayChandole/crack-tech-interviews",
  nav: [
    { title: "System Design", href: categoryHref("system-design") },
    { title: "Problems", href: problemsHref("system-design") },
    { title: "Coding", href: codingHref },
    { title: "Concepts", href: "/concepts" },
    { title: "Paths", href: "/paths" },
  ],
} as const;
