"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import type { Frame, ScenarioNode } from "@/lib/scenarios/engine";
import {
  exitPoint,
  NODE_HEIGHT,
  NODE_WIDTH,
  nodeCenter,
  viewBoxFor,
} from "@/lib/scenarios/layout";
import { cn } from "@/lib/utils";

const STEP_MS = 2400;
const PACKET_SECONDS = 0.9;

// Animated, step-through scenario. Nodes use the diagram palette by type;
// the active flow and packet use the brand accent. With reduced motion, the
// packet is replaced by an arrow on the active edge.
export function ScenarioPlayer({
  title,
  nodes,
  edges,
  frames,
  autoPlay = false,
  loop = false,
}: {
  title: string;
  nodes: ScenarioNode[];
  edges: [string, string][];
  frames: Frame[];
  autoPlay?: boolean;
  loop?: boolean;
}) {
  const [index, setIndex] = useState(0);
  const [playRequested, setPlaying] = useState(autoPlay);
  const reduceMotion = useReducedMotion();
  // Autoplay waits for an explicit Play when the reader prefers reduced motion.
  const [userStarted, setUserStarted] = useState(false);
  const playing = playRequested && (!reduceMotion || userStarted);
  const frame = frames[index];
  const isLast = index === frames.length - 1;

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      if (!isLast) setIndex(index + 1);
      else if (loop) setIndex(0);
      else setPlaying(false);
    }, STEP_MS);
    return () => clearTimeout(timer);
  }, [playing, index, isLast, loop]);

  const go = (next: number) => {
    setPlaying(false);
    setIndex(Math.min(frames.length - 1, Math.max(0, next)));
  };

  const centers = new Map(nodes.map((node) => [node.id, nodeCenter(node.at)]));
  const { width, height } = viewBoxFor(nodes.map((node) => node.at));
  const packet = frame.packet;
  const isActiveEdge = (a: string, b: string) =>
    !!packet &&
    ((packet.from === a && packet.to === b) ||
      (packet.from === b && packet.to === a));

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowRight") go(index + 1);
    else if (event.key === "ArrowLeft") go(index - 1);
    else return;
    event.preventDefault();
  };

  return (
    <div
      onKeyDown={onKeyDown}
      className="not-prose my-8 overflow-hidden rounded-lg border bg-background"
    >
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={`${title}. Step ${index + 1} of ${frames.length}: ${frame.narration}`}
        className="w-full font-sans"
      >
        <defs>
          <marker
            id="scenario-arrow"
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M0 0 L10 5 L0 10 z" fill="var(--diagram-flow)" />
          </marker>
        </defs>

        {edges.map(([a, b]) => {
          const start = exitPoint(centers.get(a)!, centers.get(b)!);
          const end = exitPoint(centers.get(b)!, centers.get(a)!);
          const active = isActiveEdge(a, b);
          const forward = packet?.from === a;
          return (
            <line
              key={`${a}-${b}`}
              x1={start.x}
              y1={start.y}
              x2={end.x}
              y2={end.y}
              stroke={
                active ? "var(--diagram-flow)" : "var(--muted-foreground)"
              }
              strokeOpacity={active ? 1 : 0.45}
              strokeWidth={active ? 3 : 2}
              markerEnd={active && forward ? "url(#scenario-arrow)" : undefined}
              markerStart={
                active && !forward ? "url(#scenario-arrow)" : undefined
              }
            />
          );
        })}

        {nodes.map((node) => {
          const center = centers.get(node.id)!;
          const status = frame.nodes[node.id];
          const color =
            status === "failed"
              ? "var(--destructive)"
              : `var(--diagram-${node.type})`;
          return (
            <g key={node.id}>
              <rect
                x={center.x - NODE_WIDTH / 2}
                y={center.y - NODE_HEIGHT / 2}
                width={NODE_WIDTH}
                height={NODE_HEIGHT}
                rx={10}
                fill={
                  status === "failed"
                    ? "var(--muted)"
                    : `var(--diagram-${node.type}-subtle)`
                }
                stroke={status === "active" ? "var(--diagram-flow)" : color}
                strokeWidth={status === "active" ? 3 : 2}
                strokeDasharray={status === "failed" ? "6 4" : undefined}
                className="transition-[stroke,stroke-width] duration-300"
              />
              <text
                x={center.x}
                y={center.y}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize={14}
                fontWeight={600}
                fill={color}
              >
                {node.label}
              </text>
              {status === "failed" && (
                <text
                  x={center.x}
                  y={center.y + NODE_HEIGHT / 2 + 16}
                  textAnchor="middle"
                  fontSize={12}
                  fill="var(--destructive)"
                >
                  failing
                </text>
              )}
            </g>
          );
        })}

        {packet && !reduceMotion && (
          <PacketDot
            key={index}
            from={exitPoint(centers.get(packet.from)!, centers.get(packet.to)!)}
            to={exitPoint(centers.get(packet.to)!, centers.get(packet.from)!)}
            hollow={packet.kind === "response"}
          />
        )}
      </svg>

      <div className="flex flex-col gap-3 border-t p-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Restart"
            onClick={() => go(0)}
          >
            <RotateCcw aria-hidden="true" />
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Previous step"
            onClick={() => go(index - 1)}
            disabled={index === 0}
          >
            <ChevronLeft aria-hidden="true" />
          </Button>
          <Button
            variant="secondary"
            size="icon-sm"
            aria-label={playing ? "Pause" : "Play"}
            onClick={() => {
              if (!playing && isLast) setIndex(0);
              setUserStarted(true);
              setPlaying(!playing);
            }}
          >
            {playing ? (
              <Pause aria-hidden="true" />
            ) : (
              <Play aria-hidden="true" />
            )}
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Next step"
            onClick={() => go(index + 1)}
            disabled={isLast}
          >
            <ChevronRight aria-hidden="true" />
          </Button>
          <span className="ml-2 font-mono text-xs whitespace-nowrap text-muted-foreground">
            {index + 1} / {frames.length}
          </span>
        </div>
        <p aria-live="polite" className={cn("text-sm text-foreground sm:ml-2")}>
          {frame.narration}
        </p>
      </div>
    </div>
  );
}

function PacketDot({
  from,
  to,
  hollow,
}: {
  from: { x: number; y: number };
  to: { x: number; y: number };
  hollow: boolean;
}) {
  return (
    <motion.circle
      r={8}
      initial={{ cx: from.x, cy: from.y, opacity: 0 }}
      animate={{ cx: to.x, cy: to.y, opacity: [0, 1, 1, 0.9] }}
      transition={{ duration: PACKET_SECONDS, ease: "easeInOut" }}
      fill={hollow ? "var(--background)" : "var(--diagram-flow)"}
      stroke="var(--diagram-flow)"
      strokeWidth={3}
    />
  );
}
