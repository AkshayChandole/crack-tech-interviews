import { ScenarioPlayer } from "@/components/scenario/scenario-player";
import { content } from "@/lib/content";
import { compileScenario } from "@/lib/scenarios/engine";

// <Scenario id="lb-round-robin" /> in MDX. Frames are compiled at build time;
// the player only animates them. An unknown id fails the build.
export function Scenario({ id }: { id: string }) {
  const scenario = content.getScenario(id);
  if (!scenario) throw new Error(`Unknown scenario "${id}" in <Scenario>`);
  return (
    <ScenarioPlayer
      title={scenario.title}
      nodes={scenario.nodes}
      edges={scenario.edges}
      frames={compileScenario(scenario)}
    />
  );
}
