import { ConceptHoverCard } from "@/components/concept/concept-hover-card";
import { conceptHref, content } from "@/lib/content";

// <Concept id="health-check">health checks</Concept> in MDX. Server component:
// the definition is looked up at build time, so no request happens at runtime.
// An unknown id throws, which fails the page render and the build.
export function Concept({
  id,
  children,
}: {
  id: string;
  children?: React.ReactNode;
}) {
  const concept = content.getConcept(id);
  if (!concept) throw new Error(`Unknown concept "${id}" in <Concept>`);
  return (
    <ConceptHoverCard
      term={concept.term}
      definition={concept.definition}
      href={conceptHref(concept.id)}
    >
      {children ?? concept.term}
    </ConceptHoverCard>
  );
}
