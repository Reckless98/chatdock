import type {
  Bot,
  ChatMessage,
  DerivedConnection,
  FlowNode,
  FlowRunResult,
  FlowValidationResult,
  NodeType,
} from "@/lib/types";
import { toTitleCase } from "@/lib/utils";

export function getNodeById(bot: Bot, nodeId: string) {
  return bot.nodes.find((node) => node.id === nodeId);
}

export function getStartNode(bot: Bot) {
  return bot.nodes.find((node) => node.type === "start");
}

export function getConnections(node: FlowNode): DerivedConnection[] {
  switch (node.type) {
    case "start":
      return [
        {
          label: "start",
          sourceId: node.id,
          targetId: node.config.nextNodeId,
          tone: "default",
        },
      ];
    case "message":
      return node.config.nextNodeId
        ? [
            {
              label: "next",
              sourceId: node.id,
              targetId: node.config.nextNodeId,
              tone: "default",
            },
          ]
        : [];
    case "question":
      return node.config.choices.map((choice) => ({
        label: choice.label,
        sourceId: node.id,
        targetId: choice.nextNodeId,
        tone: "default",
      }));
    case "condition":
      return [
        {
          label: "match",
          sourceId: node.id,
          targetId: node.config.trueNodeId,
          tone: "success",
        },
        {
          label: "fallback",
          sourceId: node.id,
          targetId: node.config.falseNodeId,
          tone: "warning",
        },
      ];
    case "action":
      return [
        {
          label: node.config.kind,
          sourceId: node.id,
          targetId: node.config.nextNodeId,
          tone: "default",
        },
      ];
    case "api":
      return [
        {
          label: `${node.config.method} ${node.config.endpoint}`,
          sourceId: node.id,
          targetId: node.config.nextNodeId,
          tone: "default",
        },
      ];
    default:
      return [];
  }
}

export function validateFlow(bot: Bot): FlowValidationResult {
  const issues: FlowValidationResult["issues"] = [];
  const nodeMap = new Map(bot.nodes.map((node) => [node.id, node]));
  const startNodes = bot.nodes.filter((node) => node.type === "start");
  const branchCount = bot.nodes.reduce(
    (count, node) => count + getConnections(node).length,
    0,
  );

  if (startNodes.length !== 1) {
    issues.push({
      message: "Each bot needs exactly one start node.",
      severity: "error",
    });
  }

  for (const node of bot.nodes) {
    const connections = getConnections(node);

    for (const connection of connections) {
      if (!nodeMap.has(connection.targetId)) {
        issues.push({
          message: `Connection "${connection.label}" points to a missing node.`,
          nodeId: node.id,
          severity: "error",
        });
      }
    }

    if (node.type === "question" && node.config.choices.length < 2) {
      issues.push({
        message: "Question nodes should offer at least two choices.",
        nodeId: node.id,
        severity: "warning",
      });
    }
  }

  const connected = new Set<string>();
  const queue = startNodes.length === 1 ? [startNodes[0].id] : [];

  while (queue.length > 0) {
    const currentId = queue.shift();

    if (!currentId || connected.has(currentId)) {
      continue;
    }

    connected.add(currentId);
    const node = nodeMap.get(currentId);

    if (!node) {
      continue;
    }

    for (const connection of getConnections(node)) {
      if (!connected.has(connection.targetId)) {
        queue.push(connection.targetId);
      }
    }
  }

  for (const node of bot.nodes) {
    if (!connected.has(node.id)) {
      issues.push({
        message: "This node is disconnected from the main flow.",
        nodeId: node.id,
        severity: "warning",
      });
    }
  }

  return {
    issues,
    stats: {
      branchCount,
      connectedNodes: connected.size,
      nodeCount: bot.nodes.length,
      questionCount: bot.nodes.filter((node) => node.type === "question").length,
    },
  };
}

function createMessage(kind: ChatMessage["kind"], text: string, nodeId?: string): ChatMessage {
  return {
    id: `${nodeId ?? kind}-${Math.random().toString(36).slice(2, 10)}`,
    kind,
    nodeId,
    text,
  };
}

function summarizeAction(node: Extract<FlowNode, { type: "action" | "api" }>) {
  if (node.type === "action") {
    return `${toTitleCase(node.config.kind)}: ${node.config.value}`;
  }

  return `Live backend placeholder: ${node.config.method} ${node.config.endpoint}`;
}

export function runFlowUntilPause(
  bot: Bot,
  startNodeId: string,
  answers: Record<string, string> = {},
  selectedChoiceId?: string,
): FlowRunResult {
  const messages: ChatMessage[] = [];
  const nextAnswers = { ...answers };
  let currentNodeId = startNodeId;

  if (selectedChoiceId) {
    const questionNode = getNodeById(bot, startNodeId);

    if (!questionNode || questionNode.type !== "question") {
      return { answers: nextAnswers, completed: false, events: messages };
    }

    const selectedChoice = questionNode.config.choices.find(
      (choice) => choice.id === selectedChoiceId,
    );

    if (!selectedChoice) {
      return { answers: nextAnswers, completed: false, events: messages };
    }

    nextAnswers[questionNode.config.variable] = selectedChoice.label;
    messages.push(createMessage("user", selectedChoice.label, questionNode.id));
    currentNodeId = selectedChoice.nextNodeId;
  }

  while (currentNodeId) {
    const node = getNodeById(bot, currentNodeId);

    if (!node) {
      return { answers: nextAnswers, completed: false, events: messages };
    }

    switch (node.type) {
      case "start":
        currentNodeId = node.config.nextNodeId;
        break;
      case "message":
        messages.push(createMessage("assistant", node.body, node.id));
        currentNodeId = node.config.nextNodeId ?? "";
        break;
      case "question":
        messages.push(createMessage("assistant", node.body, node.id));
        return {
          answers: nextAnswers,
          completed: false,
          events: messages,
          pauseNodeId: node.id,
        };
      case "condition":
        currentNodeId =
          nextAnswers[node.config.field] === node.config.equals
            ? node.config.trueNodeId
            : node.config.falseNodeId;
        break;
      case "action":
      case "api":
        messages.push(createMessage("system", summarizeAction(node), node.id));
        if (node.body) {
          messages.push(createMessage("assistant", node.body, node.id));
        }
        currentNodeId = node.config.nextNodeId;
        break;
      default:
        currentNodeId = "";
        break;
    }
  }

  return {
    answers: nextAnswers,
    completed: true,
    events: messages,
  };
}

export function createNode(type: Exclude<NodeType, "start">, count: number): FlowNode {
  const base = {
    body: "",
    id: `${type}-${count + 1}`,
    position: { x: 420 + count * 40, y: 120 + (count % 4) * 120 },
    title: `${toTitleCase(type)} ${count + 1}`,
  };

  switch (type) {
    case "message":
      return {
        ...base,
        body: "New message node",
        config: {},
        type,
      };
    case "question":
      return {
        ...base,
        body: "What should happen next?",
        config: {
          choices: [
            { id: `${base.id}-yes`, label: "Primary path", nextNodeId: "" },
            { id: `${base.id}-no`, label: "Fallback path", nextNodeId: "" },
          ],
          variable: "choice",
        },
        type,
      };
    case "condition":
      return {
        ...base,
        body: "Branch based on a captured field.",
        config: {
          equals: "yes",
          falseNodeId: "",
          field: "choice",
          trueNodeId: "",
        },
        type,
      };
    case "action":
      return {
        ...base,
        body: "Tag, route, or hand off the conversation.",
        config: {
          kind: "tag",
          nextNodeId: "",
          value: "priority",
        },
        type,
      };
    case "api":
      return {
        ...base,
        body: "Call your backend or data API here.",
        config: {
          endpoint: "/api/chatdock/action",
          method: "POST",
          nextNodeId: "",
        },
        type,
      };
    default:
      return {
        ...base,
        body: "New message node",
        config: {},
        type: "message",
      };
  }
}
