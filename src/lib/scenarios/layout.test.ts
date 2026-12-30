import { describe, expect, it } from "vitest";

import {
  exitPoint,
  NODE_HEIGHT,
  NODE_WIDTH,
  nodeCenter,
  viewBoxFor,
} from "@/lib/scenarios/layout";

describe("nodeCenter", () => {
  it("places grid cells left to right and top to bottom", () => {
    const origin = nodeCenter([0, 0]);
    const right = nodeCenter([1, 0]);
    const below = nodeCenter([0, 1]);
    expect(right.y).toBe(origin.y);
    expect(right.x).toBeGreaterThan(origin.x + NODE_WIDTH);
    expect(below.x).toBe(origin.x);
    expect(below.y).toBeGreaterThan(origin.y + NODE_HEIGHT);
  });
});

describe("viewBoxFor", () => {
  it("grows with the number of columns and rows", () => {
    const one = viewBoxFor([[0, 0]]);
    const wide = viewBoxFor([
      [0, 0],
      [2, 0],
    ]);
    const tall = viewBoxFor([
      [0, 0],
      [0, 3],
    ]);
    expect(wide.width).toBeGreaterThan(one.width);
    expect(wide.height).toBe(one.height);
    expect(tall.height).toBeGreaterThan(one.height);
  });

  it("contains every node", () => {
    const positions: [number, number][] = [
      [0, 1],
      [2, 0],
      [2, 2],
    ];
    const { width, height } = viewBoxFor(positions);
    for (const position of positions) {
      const center = nodeCenter(position);
      expect(center.x + NODE_WIDTH / 2).toBeLessThan(width);
      expect(center.y + NODE_HEIGHT / 2).toBeLessThan(height);
    }
  });
});

describe("exitPoint", () => {
  it("leaves through the right edge for a node to the right", () => {
    const from = { x: 100, y: 100 };
    expect(exitPoint(from, { x: 400, y: 100 })).toEqual({
      x: 100 + NODE_WIDTH / 2,
      y: 100,
    });
  });

  it("leaves through the bottom edge for a node below", () => {
    const from = { x: 100, y: 100 };
    expect(exitPoint(from, { x: 100, y: 400 })).toEqual({
      x: 100,
      y: 100 + NODE_HEIGHT / 2,
    });
  });

  it("stays on the box border for diagonals", () => {
    const from = { x: 0, y: 0 };
    const point = exitPoint(from, { x: 300, y: 300 });
    // The box is wider than tall, so a 45° line exits through the bottom edge.
    expect(point.y).toBe(NODE_HEIGHT / 2);
    expect(point.x).toBe(NODE_HEIGHT / 2);
  });
});
