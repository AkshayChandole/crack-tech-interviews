import { codingDifficultyLabel } from "@/lib/content/labels";
import { cn } from "@/lib/utils";

type Difficulty = Parameters<typeof codingDifficultyLabel>[0];

const colors: Record<Difficulty, string> = {
  easy: "text-difficulty-easy",
  medium: "text-difficulty-medium",
  hard: "text-difficulty-hard",
};

export function DifficultyBadge({
  difficulty,
  className,
}: {
  difficulty: Difficulty;
  className?: string;
}) {
  return (
    <span className={cn("text-sm font-medium", colors[difficulty], className)}>
      {codingDifficultyLabel(difficulty)}
    </span>
  );
}
