"use client";

import { Brain } from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  setThinkFirstEnabled,
  useThinkFirstEnabled,
} from "./think-first-store";

export function ThinkFirstToggle() {
  const enabled = useThinkFirstEnabled();
  return (
    <Button
      variant="outline"
      size="sm"
      aria-pressed={enabled}
      onClick={() => setThinkFirstEnabled(!enabled)}
      className="w-fit"
    >
      <Brain aria-hidden="true" />
      Think-first prompts: {enabled ? "On" : "Off"}
    </Button>
  );
}
