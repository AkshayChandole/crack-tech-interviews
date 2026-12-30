// Pure pan/zoom math for the diagram lightbox. Offsets are in pixels from the
// viewport center; scale 1 is the fitted size.

export interface View {
  scale: number;
  x: number;
  y: number;
}

export const MIN_SCALE = 1;
export const MAX_SCALE = 4;
export const initialView: View = { scale: 1, x: 0, y: 0 };

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

// Zooms to `scale`, keeping the point under `origin` (relative to the viewport
// center) fixed on screen. Back at the minimum scale, the view recenters.
export function zoomTo(view: View, scale: number, origin = { x: 0, y: 0 }) {
  const next = clamp(scale, MIN_SCALE, MAX_SCALE);
  if (next === MIN_SCALE) return initialView;
  const ratio = next / view.scale;
  return {
    scale: next,
    x: origin.x - (origin.x - view.x) * ratio,
    y: origin.y - (origin.y - view.y) * ratio,
  };
}

// Panning only makes sense when zoomed in.
export function panBy(view: View, dx: number, dy: number): View {
  if (view.scale === MIN_SCALE) return view;
  return { ...view, x: view.x + dx, y: view.y + dy };
}
