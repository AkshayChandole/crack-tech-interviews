import { Lightbulb, Sparkles, TriangleAlert } from "lucide-react";

import { cn } from "@/lib/utils";

const variants = {
  tip: {
    label: "Interview tip",
    icon: Lightbulb,
    accent: "border-callout-tip text-callout-tip",
  },
  staff: {
    label: "Staff insight",
    icon: Sparkles,
    accent: "border-callout-staff text-callout-staff",
  },
  mistake: {
    label: "Common mistake",
    icon: TriangleAlert,
    accent: "border-callout-mistake text-callout-mistake",
  },
} as const;

export type CalloutType = keyof typeof variants;

// <Callout type="staff">…</Callout> in MDX. `title` overrides the default label.
export function Callout({
  type = "tip",
  title,
  children,
}: {
  type?: CalloutType;
  title?: string;
  children: React.ReactNode;
}) {
  const variant = variants[type];
  const Icon = variant.icon;
  const label = title ?? variant.label;

  return (
    <div
      role="note"
      aria-label={label}
      className={cn(
        "my-8 rounded-r-lg border-l-4 bg-muted px-5 py-4",
        variant.accent,
      )}
    >
      <p className="not-prose mb-2 flex items-center gap-2 text-sm font-semibold">
        <Icon aria-hidden="true" className="size-4" />
        {label}
      </p>
      <div className="text-foreground [&>:first-child]:mt-0 [&>:last-child]:mb-0">
        {children}
      </div>
    </div>
  );
}
