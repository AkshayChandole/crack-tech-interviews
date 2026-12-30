// Scenario engine: validates a scenario and compiles its steps into frames
// that the renderer draws one at a time. Pure and deterministic, no DOM.

export type NodeType =
  "client" | "service" | "database" | "cache" | "queue" | "external";

export interface ScenarioNode {
  id: string;
  label: string;
  type: NodeType;
  at: [number, number];
}

export type ScenarioStep =
  | {
      action: "request" | "response";
      from: string;
      to: string;
      narration: string;
    }
  | {
      action: "fail" | "recover" | "highlight";
      node: string;
      narration: string;
    };

export interface Scenario {
  id: string;
  title: string;
  nodes: ScenarioNode[];
  edges: [string, string][];
  steps: ScenarioStep[];
}

export type NodeStatus = "idle" | "active" | "failed";

export interface Frame {
  narration: string;
  // Status of every node in this frame.
  nodes: Record<string, NodeStatus>;
  // Traffic moving along an edge in this frame, if any.
  packet?: { from: string; to: string; kind: "request" | "response" };
}

const edgeKey = (a: string, b: string) => [a, b].sort().join("|");

// Cross-reference checks a schema can't express. Empty when valid.
export function validateScenario(scenario: Scenario): string[] {
  const errors: string[] = [];
  const label = `scenario "${scenario.id}"`;
  const nodeIds = new Set<string>();
  const positions = new Map<string, string>();

  for (const node of scenario.nodes) {
    if (nodeIds.has(node.id)) {
      errors.push(`${label}: duplicate node "${node.id}"`);
    }
    nodeIds.add(node.id);
    const position = node.at.join(",");
    const other = positions.get(position);
    if (other) {
      errors.push(
        `${label}: nodes "${other}" and "${node.id}" share grid position [${position}]`,
      );
    }
    positions.set(position, node.id);
  }

  const edges = new Set<string>();
  for (const [a, b] of scenario.edges) {
    for (const end of [a, b]) {
      if (!nodeIds.has(end)) {
        errors.push(`${label}: edge references unknown node "${end}"`);
      }
    }
    if (a === b) errors.push(`${label}: edge connects "${a}" to itself`);
    edges.add(edgeKey(a, b));
  }

  scenario.steps.forEach((step, index) => {
    const where = `${label} step ${index + 1}`;
    if ("from" in step) {
      for (const end of [step.from, step.to]) {
        if (!nodeIds.has(end)) {
          errors.push(`${where}: unknown node "${end}"`);
        }
      }
      if (!edges.has(edgeKey(step.from, step.to))) {
        errors.push(
          `${where}: no edge between "${step.from}" and "${step.to}"`,
        );
      }
    } else if (!nodeIds.has(step.node)) {
      errors.push(`${where}: unknown node "${step.node}"`);
    }
  });

  return errors;
}

// One frame per step. Failures persist across frames until a "recover" step;
// the nodes involved in a step are "active" in its frame only.
export function compileScenario(scenario: Scenario): Frame[] {
  const failed = new Set<string>();

  return scenario.steps.map((step) => {
    const active = new Set<string>();
    let packet: Frame["packet"];

    switch (step.action) {
      case "request":
      case "response":
        active.add(step.from).add(step.to);
        packet = { from: step.from, to: step.to, kind: step.action };
        break;
      case "fail":
        failed.add(step.node);
        break;
      case "recover":
        failed.delete(step.node);
        active.add(step.node);
        break;
      case "highlight":
        active.add(step.node);
        break;
    }

    const nodes: Record<string, NodeStatus> = {};
    for (const node of scenario.nodes) {
      nodes[node.id] = failed.has(node.id)
        ? "failed"
        : active.has(node.id)
          ? "active"
          : "idle";
    }
    return { narration: step.narration, nodes, ...(packet && { packet }) };
  });
}
