import { requiredProblemSections } from "./validate";

type Section = (typeof requiredProblemSections)[number];

// How a 45-minute interview divides across the required problem sections.
// null: reference sections read after practice, not part of the interview.
const minutes: Record<Section, [number, number] | null> = {
  "Problem statement & clarifying questions": [0, 3],
  "Functional & non-functional requirements": [3, 7],
  "Back-of-the-envelope estimates": [7, 10],
  "API design": [10, 13],
  "Data model": [13, 16],
  "High-level design": [16, 25],
  "Deep dives": [25, 36],
  "Bottlenecks & failure modes": [36, 40],
  "Trade-offs & alternatives considered": [40, 43],
  "Senior vs. staff: what a staff-level answer adds": null,
  "Follow-up questions": [43, 45],
  "45-minute interview timeline": null,
};

// "0–3 min", "Reference", or undefined for headings that aren't sections.
export function sectionTimeLabel(title: string): string | undefined {
  if (!(title in minutes)) return undefined;
  const range = minutes[title as Section];
  return range ? `${range[0]}–${range[1]} min` : "Reference";
}
