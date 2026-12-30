import { describe, expect, it } from "vitest";

import {
  compileScenario,
  type Scenario,
  validateScenario,
} from "@/lib/scenarios/engine";

function scenario(overrides: Partial<Scenario> = {}): Scenario {
  return {
    id: "lb",
    title: "Load balancer",
    nodes: [
      { id: "client", label: "Client", type: "client", at: [0, 1] },
      { id: "lb", label: "LB", type: "service", at: [1, 1] },
      { id: "a", label: "A", type: "service", at: [2, 0] },
      { id: "b", label: "B", type: "service", at: [2, 2] },
    ],
    edges: [
      ["client", "lb"],
      ["lb", "a"],
      ["lb", "b"],
    ],
    steps: [
      { action: "request", from: "client", to: "lb", narration: "Send" },
      { action: "request", from: "lb", to: "a", narration: "Route to A" },
      { action: "fail", node: "b", narration: "B fails" },
      { action: "response", from: "a", to: "lb", narration: "A replies" },
      { action: "recover", node: "b", narration: "B recovers" },
      { action: "highlight", node: "lb", narration: "Look at the LB" },
    ],
    ...overrides,
  };
}

describe("validateScenario", () => {
  it("accepts a consistent scenario", () => {
    expect(validateScenario(scenario())).toEqual([]);
  });

  it("allows traffic in either direction along an edge", () => {
    const s = scenario({
      steps: [{ action: "response", from: "lb", to: "client", narration: "x" }],
    });
    expect(validateScenario(s)).toEqual([]);
  });

  it.each([
    [
      "duplicate nodes",
      scenario({
        nodes: [
          ...scenario().nodes,
          { id: "a", label: "A2", type: "service", at: [3, 0] },
        ],
      }),
      'scenario "lb": duplicate node "a"',
    ],
    [
      "overlapping positions",
      scenario({
        nodes: [
          ...scenario().nodes,
          { id: "c", label: "C", type: "service", at: [2, 0] },
        ],
      }),
      'scenario "lb": nodes "a" and "c" share grid position [2,0]',
    ],
    [
      "edges to unknown nodes",
      scenario({ edges: [["client", "db"]] }),
      'scenario "lb": edge references unknown node "db"',
    ],
    [
      "self edges",
      scenario({ edges: [["lb", "lb"]] }),
      'scenario "lb": edge connects "lb" to itself',
    ],
    [
      "traffic without an edge",
      scenario({
        steps: [{ action: "request", from: "client", to: "a", narration: "x" }],
      }),
      'scenario "lb" step 1: no edge between "client" and "a"',
    ],
    [
      "steps on unknown nodes",
      scenario({ steps: [{ action: "fail", node: "db", narration: "x" }] }),
      'scenario "lb" step 1: unknown node "db"',
    ],
  ])("reports %s", (_, input, message) => {
    expect(validateScenario(input)).toContain(message);
  });
});

describe("compileScenario", () => {
  const frames = compileScenario(scenario());

  it("produces one frame per step with its narration", () => {
    expect(frames.map((frame) => frame.narration)).toEqual([
      "Send",
      "Route to A",
      "B fails",
      "A replies",
      "B recovers",
      "Look at the LB",
    ]);
  });

  it("moves a packet and activates both ends for traffic steps", () => {
    expect(frames[0].packet).toEqual({
      from: "client",
      to: "lb",
      kind: "request",
    });
    expect(frames[0].nodes).toEqual({
      client: "active",
      lb: "active",
      a: "idle",
      b: "idle",
    });
    expect(frames[3].packet?.kind).toBe("response");
  });

  it("keeps a failure until the node recovers", () => {
    expect(frames[2].nodes.b).toBe("failed");
    expect(frames[3].nodes.b).toBe("failed");
    expect(frames[4].nodes.b).toBe("active");
    expect(frames[5].nodes.b).toBe("idle");
  });

  it("has no packet for non-traffic steps", () => {
    expect(frames[2].packet).toBeUndefined();
    expect(frames[5].packet).toBeUndefined();
    expect(frames[5].nodes.lb).toBe("active");
  });

  it("is deterministic", () => {
    expect(compileScenario(scenario())).toEqual(frames);
  });
});
