import { describe, expect, it } from "vitest";

import {
  countCompleted,
  emptyProgress,
  parseProgress,
  setFlag,
} from "@/features/progress/state";

const date = new Date("2026-12-30T10:00:00Z");

describe("parseProgress", () => {
  it("returns an empty state for missing, invalid, or unknown data", () => {
    expect(parseProgress(null)).toEqual(emptyProgress);
    expect(parseProgress("not json")).toEqual(emptyProgress);
    expect(parseProgress('{"version":99,"completed":{}}')).toEqual(
      emptyProgress,
    );
    expect(
      parseProgress('{"version":1,"completed":[],"bookmarked":{}}'),
    ).toEqual(emptyProgress);
  });

  it("reads a valid version 1 state", () => {
    const raw = JSON.stringify({
      version: 1,
      completed: { sharding: "2026-12-01" },
      bookmarked: {},
    });
    expect(parseProgress(raw).completed).toEqual({ sharding: "2026-12-01" });
  });
});

describe("setFlag", () => {
  it("marks and unmarks items with the date", () => {
    const marked = setFlag(emptyProgress, "completed", "sharding", true, date);
    expect(marked.completed).toEqual({ sharding: "2026-12-30" });
    const unmarked = setFlag(marked, "completed", "sharding", false, date);
    expect(unmarked.completed).toEqual({});
  });

  it("does not mutate the previous state", () => {
    const marked = setFlag(emptyProgress, "bookmarked", "chat", true, date);
    expect(emptyProgress.bookmarked).toEqual({});
    expect(marked.bookmarked).toEqual({ chat: "2026-12-30" });
  });
});

describe("countCompleted", () => {
  it("counts completed items among the given ids", () => {
    const state = setFlag(emptyProgress, "completed", "a", true, date);
    expect(countCompleted(state, ["a", "b", "c"])).toBe(1);
    expect(countCompleted(state, [])).toBe(0);
  });
});
