"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

// Inline term with a definition card. Opens on hover (mouse), on focus + Enter
// or Space (keyboard), and on tap (touch); Esc closes it.
export function ConceptHoverCard({
  term,
  definition,
  href,
  children,
}: {
  term: string;
  definition: string;
  href: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const openNow = () => {
    clearTimeout(closeTimer.current);
    setOpen(true);
  };
  // A short delay lets the pointer move from the term into the card.
  const closeSoon = () => {
    closeTimer.current = setTimeout(() => setOpen(false), 150);
  };
  const hoverProps = {
    onPointerEnter: (event: React.PointerEvent) =>
      event.pointerType === "mouse" && openNow(),
    onPointerLeave: (event: React.PointerEvent) =>
      event.pointerType === "mouse" && closeSoon(),
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          {...hoverProps}
          className="cursor-help rounded-sm underline decoration-primary decoration-dotted decoration-2 underline-offset-4 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          {children}
        </button>
      </PopoverTrigger>
      <PopoverContent {...hoverProps} className="w-72 text-sm">
        <p className="font-semibold text-foreground">{term}</p>
        <p className="mt-1 text-muted-foreground">{definition}</p>
        <Link
          href={href}
          className="mt-3 inline-flex items-center gap-1 font-medium text-link hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          Learn more
          <ArrowRight aria-hidden="true" className="size-3.5" />
        </Link>
      </PopoverContent>
    </Popover>
  );
}
