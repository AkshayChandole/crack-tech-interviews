import { describe, expect, it } from "vitest";

import {
  initialView,
  MAX_SCALE,
  panBy,
  zoomTo,
} from "@/components/diagram/pan-zoom";

describe("zoomTo", () => {
  it("zooms around the center by default", () => {
    expect(zoomTo(initialView, 2)).toEqual({ scale: 2, x: 0, y: 0 });
  });

  it("keeps the point under the cursor fixed", () => {
    // A point 100px right of center stays at 100px after zooming 1 → 2.
    const view = zoomTo(initialView, 2, { x: 100, y: 0 });
    expect(view).toEqual({ scale: 2, x: -100, y: 0 });
    expect(100 - view.x).toBe(200); // the point is now 200px into the image
  });

  it("clamps to the maximum scale", () => {
    expect(zoomTo(initialView, 10).scale).toBe(MAX_SCALE);
  });

  it("recenters when zooming back out to the minimum", () => {
    const zoomed = { scale: 2, x: -80, y: 40 };
    expect(zoomTo(zoomed, 0.5)).toEqual(initialView);
  });
});

describe("panBy", () => {
  it("pans when zoomed in", () => {
    expect(panBy({ scale: 2, x: 0, y: 0 }, 30, -10)).toEqual({
      scale: 2,
      x: 30,
      y: -10,
    });
  });

  it("does nothing at the fitted size", () => {
    expect(panBy(initialView, 30, 30)).toBe(initialView);
  });
});
