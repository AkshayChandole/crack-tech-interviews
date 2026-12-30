// Grid layout for scenario diagrams: author grid positions → SVG coordinates.

export const NODE_WIDTH = 150;
export const NODE_HEIGHT = 56;
const COLUMN_WIDTH = 210;
const ROW_HEIGHT = 100;
const PADDING = 24;

export interface Point {
  x: number;
  y: number;
}

// Center of the node at grid position [column, row].
export function nodeCenter([column, row]: [number, number]): Point {
  return {
    x: PADDING + NODE_WIDTH / 2 + column * COLUMN_WIDTH,
    y: PADDING + NODE_HEIGHT / 2 + row * ROW_HEIGHT,
  };
}

// SVG viewBox that fits every node with padding.
export function viewBoxFor(positions: [number, number][]) {
  const columns = Math.max(...positions.map(([column]) => column)) + 1;
  const rows = Math.max(...positions.map(([, row]) => row)) + 1;
  const width = PADDING * 2 + NODE_WIDTH + (columns - 1) * COLUMN_WIDTH;
  const height = PADDING * 2 + NODE_HEIGHT + (rows - 1) * ROW_HEIGHT;
  return { width, height };
}

// Where the line from `from`'s center toward `to`'s center leaves `from`'s
// box, so edges and packets start and end at node borders, not centers.
export function exitPoint(from: Point, to: Point): Point {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  if (dx === 0 && dy === 0) return from;
  const scale = Math.min(
    dx === 0 ? Infinity : NODE_WIDTH / 2 / Math.abs(dx),
    dy === 0 ? Infinity : NODE_HEIGHT / 2 / Math.abs(dy),
  );
  return { x: from.x + dx * scale, y: from.y + dy * scale };
}
