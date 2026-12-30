// Coding track constants, free of Velite so client components can import them.

export const codingDifficulties = ["easy", "medium", "hard"] as const;

// Approaches always appear in this order; "better" is optional.
export const approachIds = ["brute-force", "better", "optimal"] as const;
export type ApproachId = (typeof approachIds)[number];

export const codeLanguages = ["cpp", "python"] as const;
export type CodeLanguage = (typeof codeLanguages)[number];

// Headings (h2) of the approach sections in a coding problem.
export const approachSectionTitles: Record<ApproachId, string> = {
  "brute-force": "Brute force",
  better: "Better",
  optimal: "Optimal",
};
