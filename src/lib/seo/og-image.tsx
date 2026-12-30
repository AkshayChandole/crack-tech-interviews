import { ImageResponse } from "next/og";

import { siteConfig } from "@/lib/site";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

// Shared social card: brand wordmark, a label, the title, and a summary, on
// the dark theme's colors. Rendered at build time for every page.
export function renderOgImage({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description?: string;
}) {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px 72px",
        background: "#09090b",
        color: "#fafafa",
        borderBottom: "12px solid #14b8a6",
      }}
    >
      <div style={{ display: "flex", fontSize: 34, fontWeight: 700 }}>
        <span style={{ color: "#2dd4bf" }}>Crack</span>
        <span>TechInterviews</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div
          style={{
            display: "flex",
            fontSize: 26,
            color: "#2dd4bf",
            textTransform: "uppercase",
            letterSpacing: 2,
          }}
        >
          {label}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: title.length > 40 ? 64 : 76,
            fontWeight: 700,
            lineHeight: 1.1,
          }}
        >
          {title}
        </div>
        {description && (
          <div
            style={{
              display: "flex",
              fontSize: 30,
              color: "#a1a1aa",
              lineHeight: 1.4,
            }}
          >
            {description.length > 150
              ? `${description.slice(0, 147)}…`
              : description}
          </div>
        )}
      </div>
      <div style={{ display: "flex", fontSize: 24, color: "#a1a1aa" }}>
        {siteConfig.description}
      </div>
    </div>,
    ogSize,
  );
}
