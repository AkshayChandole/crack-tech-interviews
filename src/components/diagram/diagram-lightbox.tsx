"use client";

import { useEffect, useRef, useState } from "react";
import { Maximize2, Minus, Plus, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { initialView, panBy, type View, zoomTo } from "./pan-zoom";

const STEP = 1.25;

// Full-screen view of a diagram with zoom (wheel, buttons, +/- keys),
// pan (drag, arrow keys), and reset (0 key).
export function DiagramLightbox({
  light,
  dark,
  alt,
  caption,
}: {
  light: string;
  dark: string;
  alt: string;
  caption?: string;
}) {
  const [view, setView] = useState<View>(initialView);
  const viewportRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number } | null>(null);

  // Wheel zoom needs a non-passive listener to stop the page from scrolling.
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      const rect = viewport.getBoundingClientRect();
      const origin = {
        x: event.clientX - rect.left - rect.width / 2,
        y: event.clientY - rect.top - rect.height / 2,
      };
      setView((current) =>
        zoomTo(
          current,
          current.scale * (event.deltaY < 0 ? STEP : 1 / STEP),
          origin,
        ),
      );
    };
    viewport.addEventListener("wheel", onWheel, { passive: false });
    return () => viewport.removeEventListener("wheel", onWheel);
  });

  const onKeyDown = (event: React.KeyboardEvent) => {
    const pan = 40;
    const actions: Record<string, () => View> = {
      "+": () => zoomTo(view, view.scale * STEP),
      "=": () => zoomTo(view, view.scale * STEP),
      "-": () => zoomTo(view, view.scale / STEP),
      "0": () => initialView,
      ArrowLeft: () => panBy(view, pan, 0),
      ArrowRight: () => panBy(view, -pan, 0),
      ArrowUp: () => panBy(view, 0, pan),
      ArrowDown: () => panBy(view, 0, -pan),
    };
    const action = actions[event.key];
    if (action) {
      event.preventDefault();
      setView(action());
    }
  };

  const imageStyle = {
    transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})`,
  };

  return (
    <Dialog onOpenChange={() => setView(initialView)}>
      <DialogTrigger asChild>
        <Button
          variant="secondary"
          size="icon-sm"
          aria-label="Expand diagram"
          title="Expand diagram"
          className="absolute top-3 right-3 opacity-80 hover:opacity-100"
        >
          <Maximize2 aria-hidden="true" />
        </Button>
      </DialogTrigger>
      <DialogContent
        onKeyDown={onKeyDown}
        className="flex h-[90svh] w-[95vw] max-w-[95vw] flex-col gap-3 p-4 sm:max-w-[95vw]"
      >
        <DialogTitle className="sr-only">Diagram</DialogTitle>
        <DialogDescription className="sr-only">
          {alt} Use the plus and minus keys to zoom, arrow keys to pan, and 0 to
          reset.
        </DialogDescription>
        <div
          ref={viewportRef}
          className="relative flex-1 cursor-grab touch-none overflow-hidden rounded-md bg-background active:cursor-grabbing"
          onPointerDown={(event) => {
            drag.current = { x: event.clientX, y: event.clientY };
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerMove={(event) => {
            if (!drag.current) return;
            const dx = event.clientX - drag.current.x;
            const dy = event.clientY - drag.current.y;
            drag.current = { x: event.clientX, y: event.clientY };
            setView((current) => panBy(current, dx, dy));
          }}
          onPointerUp={() => (drag.current = null)}
          onDoubleClick={() =>
            setView(view.scale > 1 ? initialView : zoomTo(view, 2))
          }
        >
          {/* eslint-disable @next/next/no-img-element -- static SVG assets */}
          <img
            src={light}
            alt=""
            draggable={false}
            style={imageStyle}
            className="absolute inset-0 size-full object-contain dark:hidden"
          />
          <img
            src={dark}
            alt=""
            draggable={false}
            style={imageStyle}
            className="absolute inset-0 hidden size-full object-contain dark:block"
          />
          {/* eslint-enable @next/next/no-img-element */}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="outline"
            size="icon-sm"
            aria-label="Zoom out"
            onClick={() => setView(zoomTo(view, view.scale / STEP))}
          >
            <Minus aria-hidden="true" />
          </Button>
          <span className="w-12 text-center font-mono text-xs text-muted-foreground">
            {Math.round(view.scale * 100)}%
          </span>
          <Button
            variant="outline"
            size="icon-sm"
            aria-label="Zoom in"
            onClick={() => setView(zoomTo(view, view.scale * STEP))}
          >
            <Plus aria-hidden="true" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setView(initialView)}
          >
            <RotateCcw aria-hidden="true" />
            Reset
          </Button>
          {caption && (
            <p className="ml-auto text-sm text-muted-foreground">{caption}</p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
