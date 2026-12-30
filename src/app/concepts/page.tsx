import type { Metadata } from "next";
import Link from "next/link";

import { conceptHref, content } from "@/lib/content";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Concepts",
  description:
    "A glossary of system design concepts, each with a short definition and links to the lessons that cover it.",
  path: "/concepts",
});

export default function ConceptsPage() {
  const concepts = content.getConcepts();
  // Group alphabetically by first letter of the term.
  const groups = Object.entries(
    Object.groupBy(concepts, (concept) => concept.term[0].toUpperCase()),
  );

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-10 px-4 py-12 sm:px-6 sm:py-16">
      <header className="flex max-w-3xl flex-col gap-3">
        <h1 className="text-4xl font-semibold tracking-tight">Concepts</h1>
        <p className="text-lg text-muted-foreground">
          Short definitions of the terms used across lessons and problems. Hover
          a dotted term in any lesson to see its definition in place.
        </p>
      </header>

      {groups.length > 0 ? (
        <div className="flex flex-col gap-8">
          {groups.map(([letter, items]) => (
            <section key={letter} aria-labelledby={`letter-${letter}`}>
              <h2
                id={`letter-${letter}`}
                className="mb-3 border-b pb-2 font-mono text-sm font-medium text-muted-foreground"
              >
                {letter}
              </h2>
              <dl className="flex flex-col gap-4">
                {items?.map((concept) => (
                  <div key={concept.id}>
                    <dt>
                      <Link
                        href={conceptHref(concept.id)}
                        className="font-semibold hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                      >
                        {concept.term}
                      </Link>
                    </dt>
                    <dd className="mt-1 text-muted-foreground">
                      {concept.definition}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
      ) : (
        <p className="rounded-lg border border-dashed p-8 text-center text-muted-foreground">
          Concepts are being written. Check back soon.
        </p>
      )}
    </div>
  );
}
