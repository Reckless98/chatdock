import { describe, expect, it } from "vitest";
import { runFlowUntilPause, validateFlow } from "@/lib/flow-engine";
import { mockBots } from "@/lib/mock-data";
import type { Bot } from "@/lib/types";

describe("flow-engine", () => {
  it("validates the sample support bot without flow errors", () => {
    const supportBot = mockBots[0];
    const result = validateFlow(supportBot);

    expect(result.issues.filter((issue) => issue.severity === "error")).toHaveLength(0);
    expect(result.stats.nodeCount).toBe(supportBot.nodes.length);
  });

  it("walks a support conversation through a question branch", () => {
    const supportBot = mockBots[0];
    const opening = runFlowUntilPause(supportBot, supportBot.nodes[0].id);

    expect(opening.pauseNodeId).toBe("support-topic");
    expect(opening.events.map((event) => event.text)).toEqual([
      "Hey there. I can sort billing, orders, or product questions in one thread.",
      "What do you need help with today?",
    ]);

    const billing = runFlowUntilPause(
      supportBot,
      opening.pauseNodeId ?? "",
      opening.answers,
      "billing",
    );

    expect(billing.completed).toBe(true);
    expect(billing.events.some((event) => event.text.includes("invoice link"))).toBe(true);
  });

  it("flags disconnected nodes as warnings", () => {
    const supportBot = mockBots[0];
    const brokenBot: Bot = {
      ...supportBot,
      nodes: [
        ...supportBot.nodes,
        {
          body: "Orphan node",
          config: {},
          id: "orphan-message",
          position: { x: 10, y: 10 },
          title: "Orphan",
          type: "message",
        },
      ],
    };

    const result = validateFlow(brokenBot);

    expect(result.issues.some((issue) => issue.nodeId === "orphan-message")).toBe(true);
  });
});
