import { describe, expect, it } from "vitest";

import { reportIssueUrl } from "@/features/feedback/report-issue";

describe("reportIssueUrl", () => {
  const url = new URL(
    reportIssueUrl("https://github.com/acme/site", {
      title: "Load Balancing",
      path: "/system-design/load-balancing",
    }),
  );

  it("points at the repository's new-issue form", () => {
    expect(url.origin + url.pathname).toBe(
      "https://github.com/acme/site/issues/new",
    );
  });

  it("pre-fills the title, page, and label", () => {
    expect(url.searchParams.get("title")).toBe("Content issue: Load Balancing");
    expect(url.searchParams.get("body")).toContain(
      "**URL:** /system-design/load-balancing",
    );
    expect(url.searchParams.get("labels")).toBe("content");
  });
});
