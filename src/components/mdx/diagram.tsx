import { DiagramLightbox } from "@/components/diagram/diagram-lightbox";
import { content } from "@/lib/content";

// <Diagram id="load-balancer-overview" /> in MDX. Shows the light or dark SVG
// for the current theme, the caption, and a button to open a zoomable view.
// An unknown id throws, which fails the page render and the build.
export function Diagram({ id }: { id: string }) {
  const diagram = content.getDiagram(id);
  if (!diagram) throw new Error(`Unknown diagram "${id}" in <Diagram>`);

  return (
    <figure className="not-prose relative my-8">
      <div className="relative rounded-lg border bg-background p-4">
        {/* eslint-disable @next/next/no-img-element -- static SVG assets */}
        <img
          src={diagram.light}
          alt={diagram.alt}
          className="mx-auto w-full dark:hidden"
        />
        <img
          src={diagram.dark}
          alt={diagram.alt}
          className="mx-auto hidden w-full dark:block"
        />
        {/* eslint-enable @next/next/no-img-element */}
        <DiagramLightbox
          light={diagram.light}
          dark={diagram.dark}
          alt={diagram.alt}
          caption={diagram.caption}
        />
      </div>
      {diagram.caption && (
        <figcaption className="mt-3 text-center text-sm text-muted-foreground">
          {diagram.caption}
        </figcaption>
      )}
    </figure>
  );
}
