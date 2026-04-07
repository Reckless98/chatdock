"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Activity,
  Braces,
  GitBranchPlus,
  MessageSquareText,
  PlayCircle,
  Split,
  WandSparkles,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { ChatWidget } from "@/components/chat/chat-widget";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { getConnections, validateFlow } from "@/lib/flow-engine";
import { useChatDock } from "@/lib/store";
import type { FlowNode } from "@/lib/types";
import { cn } from "@/lib/utils";

const nodeMeta = {
  action: { icon: WandSparkles, tone: "bg-primary/10 text-primary" },
  api: { icon: Braces, tone: "bg-sky-500/10 text-sky-500" },
  condition: { icon: Split, tone: "bg-amber-500/10 text-amber-500" },
  message: { icon: MessageSquareText, tone: "bg-emerald-500/10 text-emerald-500" },
  question: { icon: GitBranchPlus, tone: "bg-fuchsia-500/10 text-fuchsia-500" },
  start: { icon: PlayCircle, tone: "bg-foreground/10 text-foreground" },
} as const;

interface DragState {
  nodeId: string;
  originX: number;
  originY: number;
  startX: number;
  startY: number;
}

function DetailField({
  children,
  label,
}: {
  children: React.ReactNode;
  label: string;
}) {
  return (
    <label className="grid gap-2 text-sm text-muted-foreground">
      <span>{label}</span>
      {children}
    </label>
  );
}

export function FlowBuilder({ botId }: { botId: string }) {
  const { addNode, state, updateBotNode, updateBotNodePosition } = useChatDock();
  const bot = state.bots.find((item) => item.id === botId);
  const [selectedNodeId, setSelectedNodeId] = useState(bot?.nodes[0]?.id ?? "");
  const [dragState, setDragState] = useState<DragState | null>(null);

  useEffect(() => {
    if (!dragState || !bot) {
      return;
    }

    const currentBotId = bot.id;
    const activeDrag = dragState;

    function handleMove(event: MouseEvent) {
      updateBotNodePosition(currentBotId, activeDrag.nodeId, {
        x: Math.max(24, activeDrag.originX + (event.clientX - activeDrag.startX)),
        y: Math.max(24, activeDrag.originY + (event.clientY - activeDrag.startY)),
      });
    }

    function handleUp() {
      setDragState(null);
    }

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseup", handleUp);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseup", handleUp);
    };
  }, [bot, dragState, updateBotNodePosition]);

  const validation = useMemo(() => (bot ? validateFlow(bot) : undefined), [bot]);
  const connections = useMemo(
    () => (bot ? bot.nodes.flatMap((node) => getConnections(node)) : []),
    [bot],
  );

  if (!bot || !validation) {
    return (
      <Card className="mt-6 rounded-[32px]">
        <CardHeader>
          <CardTitle>Bot not found</CardTitle>
          <CardDescription>
            Pick one of the sample bots from the dashboard and jump back in.
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  const currentBot = bot;
  const selectedNode =
    currentBot.nodes.find((node) => node.id === selectedNodeId) ?? currentBot.nodes[0];
  const canvasWidth = Math.max(...currentBot.nodes.map((node) => node.position.x)) + 360;
  const canvasHeight = Math.max(...currentBot.nodes.map((node) => node.position.y)) + 240;
  const selectableTargets = currentBot.nodes.map((node) => ({
    id: node.id,
    label: node.title,
  }));

  function updateNode(updater: (node: FlowNode) => FlowNode) {
    if (!selectedNode) {
      return;
    }

    updateBotNode(currentBot.id, selectedNode.id, updater);
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[280px_minmax(0,1fr)_340px]">
      <div className="space-y-6">
        <Card className="rounded-[30px]">
          <CardHeader>
            <Badge>Node palette</Badge>
            <CardTitle>Add a new step</CardTitle>
            <CardDescription>
              The flow stays mock-light, but every node edits real state in localStorage.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3">
            {(["message", "question", "condition", "action", "api"] as const).map((type) => {
              const Icon = nodeMeta[type].icon;

              return (
                <button
                  key={type}
                  className="flex items-center gap-3 rounded-[22px] border border-border bg-card px-4 py-3 text-left transition hover:-translate-y-0.5 hover:border-primary/30"
                  onClick={() => addNode(currentBot.id, type)}
                >
                  <div className={cn("flex h-10 w-10 items-center justify-center rounded-2xl", nodeMeta[type].tone)}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{type}</p>
                    <p className="text-sm text-muted-foreground">
                      {type === "message"
                        ? "Assistant copy block"
                        : type === "question"
                          ? "Fork the conversation"
                          : type === "condition"
                            ? "Branch on user data"
                            : type === "action"
                              ? "Tag or handoff"
                              : "Hit your backend"}
                    </p>
                  </div>
                </button>
              );
            })}
          </CardContent>
        </Card>

        <Card className="rounded-[30px]">
          <CardHeader>
            <Badge variant={validation.issues.length ? "warning" : "success"}>
              Flow validation
            </Badge>
            <CardTitle>{validation.issues.length ? "Needs attention" : "Flow looks healthy"}</CardTitle>
            <CardDescription>
              {validation.stats.nodeCount} nodes, {validation.stats.branchCount} live connections,{" "}
              {validation.stats.connectedNodes} reachable steps.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            {validation.issues.length ? (
              validation.issues.map((issue) => (
                <div
                  key={`${issue.nodeId ?? "flow"}-${issue.message}`}
                  className="rounded-2xl border border-border bg-card px-4 py-3"
                >
                  <p className="font-medium text-foreground">{issue.message}</p>
                  <p className="mt-1 text-muted-foreground">
                    {issue.nodeId ? `Node: ${issue.nodeId}` : "Flow-level check"}
                  </p>
                </div>
              ))
            ) : (
              <div className="rounded-2xl border border-border bg-card px-4 py-3 text-muted-foreground">
                Start node is connected, branches are mapped, and the canvas is ready to ship.
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        <Card className="rounded-[32px]">
          <CardHeader className="flex-row items-center justify-between gap-4">
            <div>
              <Badge>{currentBot.category}</Badge>
              <CardTitle className="mt-3">{currentBot.name}</CardTitle>
              <CardDescription className="mt-2">{currentBot.summary}</CardDescription>
            </div>
            <Button asChild variant="outline">
              <Link href={`/bots/${currentBot.id}/analytics`}>
                <Activity />
                View analytics
              </Link>
            </Button>
          </CardHeader>
        </Card>

        <Card className="rounded-[34px] p-4">
          <div className="surface-strong grid-surface relative h-[760px] overflow-auto rounded-[30px]">
            <div className="relative" style={{ height: canvasHeight, width: canvasWidth }}>
              <svg className="pointer-events-none absolute inset-0 h-full w-full">
                {connections.map((connection) => {
                  const source = currentBot.nodes.find(
                    (node) => node.id === connection.sourceId,
                  );
                  const target = currentBot.nodes.find(
                    (node) => node.id === connection.targetId,
                  );

                  if (!source || !target) {
                    return null;
                  }

                  const startX = source.position.x + 240;
                  const startY = source.position.y + 60;
                  const endX = target.position.x;
                  const endY = target.position.y + 60;
                  const midX = (startX + endX) / 2;
                  const path = `M ${startX} ${startY} C ${startX + 90} ${startY}, ${endX - 90} ${endY}, ${endX} ${endY}`;
                  const stroke =
                    connection.tone === "success"
                      ? "#10b981"
                      : connection.tone === "warning"
                        ? "#f59e0b"
                        : state.widgetAppearance.primaryColor;

                  return (
                    <g key={`${connection.sourceId}-${connection.targetId}-${connection.label}`}>
                      <path
                        d={path}
                        fill="none"
                        opacity="0.65"
                        stroke={stroke}
                        strokeWidth="3"
                      />
                      <foreignObject height="36" width="160" x={midX - 80} y={(startY + endY) / 2 - 18}>
                        <div className="flex h-full items-center justify-center">
                          <span className="rounded-full border border-border bg-card px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                            {connection.label}
                          </span>
                        </div>
                      </foreignObject>
                    </g>
                  );
                })}
              </svg>

              {currentBot.nodes.map((node) => {
                const Icon = nodeMeta[node.type].icon;
                const isSelected = node.id === selectedNode.id;

                return (
                  <motion.button
                    key={node.id}
                    className={cn(
                      "surface absolute w-[240px] cursor-grab rounded-[26px] p-4 text-left transition active:cursor-grabbing",
                      isSelected && "ring-2 ring-primary/30",
                    )}
                    onClick={() => setSelectedNodeId(node.id)}
                    onMouseDown={(event) => {
                      setSelectedNodeId(node.id);
                      setDragState({
                        nodeId: node.id,
                        originX: node.position.x,
                        originY: node.position.y,
                        startX: event.clientX,
                        startY: event.clientY,
                      });
                    }}
                    style={{
                      left: node.position.x,
                      top: node.position.y,
                    }}
                    whileHover={{ y: -4 }}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className={cn("flex h-10 w-10 items-center justify-center rounded-2xl", nodeMeta[node.type].tone)}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <Badge variant="muted">{node.type}</Badge>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold">{node.title}</h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted-foreground">
                      {node.body}
                    </p>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </Card>
      </div>

      <div className="space-y-6">
        <Card className="rounded-[30px]">
          <CardHeader>
            <Badge variant="muted">Inspector</Badge>
            <CardTitle>{selectedNode.title}</CardTitle>
            <CardDescription>
              Edit copy, map branches, and see the widget update alongside the flow.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <DetailField label="Title">
              <Input
                value={selectedNode.title}
                onChange={(event) =>
                  updateNode((node) => ({ ...node, title: event.target.value }))
                }
              />
            </DetailField>
            <DetailField label="Body">
              <Textarea
                value={selectedNode.body}
                onChange={(event) =>
                  updateNode((node) => ({ ...node, body: event.target.value }))
                }
              />
            </DetailField>

            {(selectedNode.type === "message" || selectedNode.type === "start") && (
              <DetailField label="Next node">
                <select
                  className="h-11 rounded-2xl border border-border bg-card px-4 text-sm text-foreground"
                  value={selectedNode.config.nextNodeId ?? ""}
                  onChange={(event) =>
                    updateNode((node) =>
                      node.type === "message" || node.type === "start"
                        ? {
                            ...node,
                            config: {
                              ...node.config,
                              nextNodeId: event.target.value,
                            },
                          }
                        : node,
                    )
                  }
                >
                  <option value="">End flow</option>
                  {selectableTargets.map((target) => (
                    <option key={target.id} value={target.id}>
                      {target.label}
                    </option>
                  ))}
                </select>
              </DetailField>
            )}

            {selectedNode.type === "question" && (
              <>
                <DetailField label="Capture field">
                  <Input
                    value={selectedNode.config.variable}
                    onChange={(event) =>
                      updateNode((node) =>
                        node.type === "question"
                          ? {
                              ...node,
                              config: {
                                ...node.config,
                                variable: event.target.value,
                              },
                            }
                          : node,
                      )
                    }
                  />
                </DetailField>
                {selectedNode.config.choices.map((choice, index) => (
                  <div key={choice.id} className="rounded-[24px] border border-border p-4">
                    <p className="mb-3 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                      Choice {index + 1}
                    </p>
                    <div className="grid gap-3">
                      <Input
                        value={choice.label}
                        onChange={(event) =>
                          updateNode((node) =>
                            node.type === "question"
                              ? {
                                  ...node,
                                  config: {
                                    ...node.config,
                                    choices: node.config.choices.map((item) =>
                                      item.id === choice.id
                                        ? { ...item, label: event.target.value }
                                        : item,
                                    ),
                                  },
                                }
                              : node,
                          )
                        }
                      />
                      <select
                        className="h-11 rounded-2xl border border-border bg-card px-4 text-sm text-foreground"
                        value={choice.nextNodeId}
                        onChange={(event) =>
                          updateNode((node) =>
                            node.type === "question"
                              ? {
                                  ...node,
                                  config: {
                                    ...node.config,
                                    choices: node.config.choices.map((item) =>
                                      item.id === choice.id
                                        ? { ...item, nextNodeId: event.target.value }
                                        : item,
                                    ),
                                  },
                                }
                              : node,
                          )
                        }
                      >
                        <option value="">Select target</option>
                        {selectableTargets.map((target) => (
                          <option key={target.id} value={target.id}>
                            {target.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                ))}
              </>
            )}

            {selectedNode.type === "condition" && (
              <>
                <DetailField label="Field">
                  <Input
                    value={selectedNode.config.field}
                    onChange={(event) =>
                      updateNode((node) =>
                        node.type === "condition"
                          ? {
                              ...node,
                              config: {
                                ...node.config,
                                field: event.target.value,
                              },
                            }
                          : node,
                      )
                    }
                  />
                </DetailField>
                <DetailField label="Match value">
                  <Input
                    value={selectedNode.config.equals}
                    onChange={(event) =>
                      updateNode((node) =>
                        node.type === "condition"
                          ? {
                              ...node,
                              config: {
                                ...node.config,
                                equals: event.target.value,
                              },
                            }
                          : node,
                      )
                    }
                  />
                </DetailField>
                <div className="grid grid-cols-2 gap-3">
                  <DetailField label="True target">
                    <select
                      className="h-11 rounded-2xl border border-border bg-card px-4 text-sm text-foreground"
                      value={selectedNode.config.trueNodeId}
                      onChange={(event) =>
                        updateNode((node) =>
                          node.type === "condition"
                            ? {
                                ...node,
                                config: {
                                  ...node.config,
                                  trueNodeId: event.target.value,
                                },
                              }
                            : node,
                        )
                      }
                    >
                      <option value="">Select node</option>
                      {selectableTargets.map((target) => (
                        <option key={target.id} value={target.id}>
                          {target.label}
                        </option>
                      ))}
                    </select>
                  </DetailField>
                  <DetailField label="False target">
                    <select
                      className="h-11 rounded-2xl border border-border bg-card px-4 text-sm text-foreground"
                      value={selectedNode.config.falseNodeId}
                      onChange={(event) =>
                        updateNode((node) =>
                          node.type === "condition"
                            ? {
                                ...node,
                                config: {
                                  ...node.config,
                                  falseNodeId: event.target.value,
                                },
                              }
                            : node,
                        )
                      }
                    >
                      <option value="">Select node</option>
                      {selectableTargets.map((target) => (
                        <option key={target.id} value={target.id}>
                          {target.label}
                        </option>
                      ))}
                    </select>
                  </DetailField>
                </div>
              </>
            )}

            {selectedNode.type === "action" && (
              <>
                <DetailField label="Action kind">
                  <select
                    className="h-11 rounded-2xl border border-border bg-card px-4 text-sm text-foreground"
                    value={selectedNode.config.kind}
                    onChange={(event) =>
                      updateNode((node) =>
                        node.type === "action"
                          ? {
                              ...node,
                              config: {
                                ...node.config,
                                kind: event.target.value as
                                  | "crm"
                                  | "handoff"
                                  | "lead_capture"
                                  | "tag",
                              },
                            }
                          : node,
                      )
                    }
                  >
                    <option value="tag">tag</option>
                    <option value="handoff">handoff</option>
                    <option value="crm">crm</option>
                    <option value="lead_capture">lead_capture</option>
                  </select>
                </DetailField>
                <DetailField label="Action value">
                  <Input
                    value={selectedNode.config.value}
                    onChange={(event) =>
                      updateNode((node) =>
                        node.type === "action"
                          ? {
                              ...node,
                              config: {
                                ...node.config,
                                value: event.target.value,
                              },
                            }
                          : node,
                      )
                    }
                  />
                </DetailField>
              </>
            )}

            {(selectedNode.type === "action" || selectedNode.type === "api") && (
              <DetailField label="Next node">
                <select
                  className="h-11 rounded-2xl border border-border bg-card px-4 text-sm text-foreground"
                  value={selectedNode.config.nextNodeId}
                  onChange={(event) =>
                    updateNode((node) => {
                      if (node.type === "action") {
                        return {
                          ...node,
                          config: {
                            ...node.config,
                            nextNodeId: event.target.value,
                          },
                        };
                      }

                      if (node.type === "api") {
                        return {
                          ...node,
                          config: {
                            ...node.config,
                            nextNodeId: event.target.value,
                          },
                        };
                      }

                      return node;
                    })
                  }
                >
                  <option value="">Select target</option>
                  {selectableTargets.map((target) => (
                    <option key={target.id} value={target.id}>
                      {target.label}
                    </option>
                  ))}
                </select>
              </DetailField>
            )}

            {selectedNode.type === "api" && (
              <>
                <DetailField label="Endpoint">
                  <Input
                    value={selectedNode.config.endpoint}
                    onChange={(event) =>
                      updateNode((node) =>
                        node.type === "api"
                          ? {
                              ...node,
                              config: {
                                ...node.config,
                                endpoint: event.target.value,
                              },
                            }
                          : node,
                      )
                    }
                  />
                </DetailField>
                <DetailField label="Method">
                  <select
                    className="h-11 rounded-2xl border border-border bg-card px-4 text-sm text-foreground"
                    value={selectedNode.config.method}
                    onChange={(event) =>
                      updateNode((node) =>
                        node.type === "api"
                          ? {
                              ...node,
                              config: {
                                ...node.config,
                                method: event.target.value as "GET" | "POST",
                              },
                            }
                          : node,
                      )
                    }
                  >
                    <option value="POST">POST</option>
                    <option value="GET">GET</option>
                  </select>
                </DetailField>
              </>
            )}
          </CardContent>
        </Card>

        <Card className="rounded-[30px]">
          <CardHeader>
            <Badge variant="success">Live preview</Badge>
            <CardTitle>Widget behavior</CardTitle>
            <CardDescription>
              This panel is running the same flow data shown on the canvas.
            </CardDescription>
          </CardHeader>
          <CardContent className="overflow-hidden">
            <ChatWidget
              appearance={state.widgetAppearance}
              bot={currentBot}
              className="w-full"
              forceOpen
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
