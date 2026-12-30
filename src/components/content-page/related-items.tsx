import Link from "next/link";

import { conceptHref, itemHref } from "@/lib/content";

interface LinkedItem {
  id: string;
  title: string;
  type: "lesson" | "problem";
  category: string;
}

function ItemList({ items }: { items: LinkedItem[] }) {
  return (
    <ul className="flex flex-col gap-1.5">
      {items.map((item) => (
        <li key={item.id}>
          <Link
            href={itemHref(item)}
            className="text-link hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            {item.title}
          </Link>
          <span className="ml-2 text-xs text-muted-foreground">
            {item.type === "lesson" ? "Lesson" : "Problem"}
          </span>
        </li>
      ))}
    </ul>
  );
}

// "Before you start" block at the top of a lesson or problem.
export function Prerequisites({ items }: { items: LinkedItem[] }) {
  if (items.length === 0) return null;
  return (
    <aside
      aria-labelledby="prerequisites-heading"
      className="mt-8 rounded-lg border bg-muted/50 p-5 text-sm"
    >
      <h2 id="prerequisites-heading" className="mb-3 font-semibold">
        Before you start
      </h2>
      <ItemList items={items} />
    </aside>
  );
}

// Related content, backlinks, and concepts at the end of a lesson or problem.
export function RelatedContent({
  related,
  referencedBy,
  concepts,
}: {
  related: LinkedItem[];
  referencedBy: LinkedItem[];
  concepts: { id: string; term: string }[];
}) {
  if (!related.length && !referencedBy.length && !concepts.length) return null;
  return (
    <section
      aria-label="Related content"
      className="mt-12 grid gap-8 border-t pt-8 text-sm sm:grid-cols-3"
    >
      {related.length > 0 && (
        <div>
          <h2 className="mb-3 font-semibold">Related</h2>
          <ItemList items={related} />
        </div>
      )}
      {referencedBy.length > 0 && (
        <div>
          <h2 className="mb-3 font-semibold">Referenced by</h2>
          <ItemList items={referencedBy} />
        </div>
      )}
      {concepts.length > 0 && (
        <div>
          <h2 className="mb-3 font-semibold">Concepts</h2>
          <ul className="flex flex-wrap gap-2">
            {concepts.map((concept) => (
              <li key={concept.id}>
                <Link
                  href={conceptHref(concept.id)}
                  className="inline-block rounded-md bg-secondary px-2 py-0.5 text-secondary-foreground hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                >
                  {concept.term}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
