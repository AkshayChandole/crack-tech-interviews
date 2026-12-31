// Human-readable labels for content metadata enums.

const difficultyLabels = {
  foundational: "Foundational",
  intermediate: "Intermediate",
  advanced: "Advanced",
} as const;

const codingDifficultyLabels = {
  easy: "Easy",
  medium: "Medium",
  hard: "Hard",
} as const;

const itemTypeLabels = {
  lesson: "Lesson",
  problem: "Problem",
  "coding-problem": "Coding problem",
} as const;

const codeLanguageLabels = { cpp: "C++", python: "Python" } as const;

const seniorityLabels = { senior: "Senior", staff: "Staff" } as const;

const lessonKindLabels = {
  concept: "Concept",
  "building-block": "Building block",
  pattern: "Pattern",
} as const;

const statusLabels = {
  draft: "Draft",
  "in-review": "In review",
  published: "Published",
} as const;

export function difficultyLabel(value: keyof typeof difficultyLabels) {
  return difficultyLabels[value];
}

export function codingDifficultyLabel(
  value: keyof typeof codingDifficultyLabels,
) {
  return codingDifficultyLabels[value];
}

export function itemTypeLabel(value: keyof typeof itemTypeLabels) {
  return itemTypeLabels[value];
}

export function codeLanguageLabel(value: keyof typeof codeLanguageLabels) {
  return codeLanguageLabels[value];
}

export function seniorityLabel(values: (keyof typeof seniorityLabels)[]) {
  return values.map((value) => seniorityLabels[value]).join(" · ");
}

export function lessonKindLabel(value: keyof typeof lessonKindLabels) {
  return lessonKindLabels[value];
}

export function statusLabel(value: keyof typeof statusLabels) {
  return statusLabels[value];
}

export function readingTimeLabel(minutes: number) {
  return `${Math.max(1, Math.round(minutes))} min read`;
}

// "key-generation" → "Key generation", for slug-valued metadata (focus areas).
export function slugLabel(slug: string) {
  const words = slug.replace(/-/g, " ");
  return words.charAt(0).toUpperCase() + words.slice(1);
}

// "1 lesson", "3 lessons".
export function countLabel(count: number, noun: string) {
  return `${count} ${noun}${count === 1 ? "" : "s"}`;
}
