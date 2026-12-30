import { describe, expect, it } from "vitest";

import { sectionTimeLabel } from "@/lib/content/problem-timeline";
import { requiredProblemSections } from "@/lib/content/validate";

describe("sectionTimeLabel", () => {
  it("labels every required section", () => {
    for (const section of requiredProblemSections) {
      expect(sectionTimeLabel(section)).toBeDefined();
    }
  });

  it("gives interview phases a minute range and reference sections a label", () => {
    expect(sectionTimeLabel("Problem statement & clarifying questions")).toBe(
      "0–3 min",
    );
    expect(sectionTimeLabel("45-minute interview timeline")).toBe("Reference");
  });

  it("ignores headings that aren't required sections", () => {
    expect(sectionTimeLabel("Code generation")).toBeUndefined();
  });
});
