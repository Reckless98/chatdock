"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { createNode } from "@/lib/flow-engine";
import { initialChatDockState } from "@/lib/mock-data";
import type {
  Bot,
  BotStatus,
  ChatDockState,
  FlowNode,
  IntegrationSettings,
  WidgetAppearance,
} from "@/lib/types";

const STORAGE_KEY = "chatdock-state";

interface ChatDockContextValue {
  addNode: (botId: string, type: "action" | "api" | "condition" | "message" | "question") => void;
  hydrated: boolean;
  recordBotEngagement: (botId: string, deltaMessages: number, resolved?: boolean) => void;
  state: ChatDockState;
  toggleBotStatus: (botId: string) => void;
  updateBotNode: (botId: string, nodeId: string, updater: (node: FlowNode) => FlowNode) => void;
  updateBotNodePosition: (
    botId: string,
    nodeId: string,
    position: FlowNode["position"],
  ) => void;
  updateSettings: (patch: Partial<IntegrationSettings>) => void;
  updateWidgetAppearance: (patch: Partial<WidgetAppearance>) => void;
}

const ChatDockContext = createContext<ChatDockContextValue | null>(null);

function mergeState(base: ChatDockState, persisted: Partial<ChatDockState>) {
  const baseBots = new Map(base.bots.map((bot) => [bot.id, bot]));
  const mergedBots =
    persisted.bots?.map((bot) => ({
      ...(baseBots.get(bot.id) ?? {}),
      ...bot,
    })) ?? base.bots;

  return {
    bots: mergedBots as Bot[],
    settings: {
      ...base.settings,
      ...persisted.settings,
    },
    widgetAppearance: {
      ...base.widgetAppearance,
      ...persisted.widgetAppearance,
    },
  };
}

export function ChatDockProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ChatDockState>(initialChatDockState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);

      if (stored) {
        const parsed = JSON.parse(stored) as Partial<ChatDockState>;
        setState(mergeState(initialChatDockState, parsed));
      }
    } catch {
      setState(initialChatDockState);
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [hydrated, state]);

  const updateBot = (botId: string, updater: (bot: Bot) => Bot) => {
    setState((current) => ({
      ...current,
      bots: current.bots.map((bot) => (bot.id === botId ? updater(bot) : bot)),
    }));
  };

  const value = useMemo<ChatDockContextValue>(
    () => ({
      addNode(botId, type) {
        updateBot(botId, (bot) => ({
          ...bot,
          nodes: [...bot.nodes, createNode(type, bot.nodes.length)],
        }));
      },
      hydrated,
      recordBotEngagement(botId, deltaMessages, resolved = false) {
        updateBot(botId, (bot) => {
          const conversations = resolved ? bot.conversations + 1 : bot.conversations;
          const resolvedTotal = Math.round((bot.resolutionRate / 100) * bot.conversations);
          const nextResolved = resolved ? resolvedTotal + 1 : resolvedTotal;

          return {
            ...bot,
            analytics: {
              ...bot.analytics,
              trend: bot.analytics.trend.map((point, index, trend) =>
                index === trend.length - 1 && resolved
                  ? {
                      ...point,
                      conversations: point.conversations + 1,
                    }
                  : point,
              ),
            },
            conversations,
            messageCount: bot.messageCount + deltaMessages,
            resolutionRate:
              conversations > 0 ? Math.round((nextResolved / conversations) * 100) : bot.resolutionRate,
          };
        });
      },
      state,
      toggleBotStatus(botId) {
        updateBot(botId, (bot) => ({
          ...bot,
          status: (bot.status === "active" ? "inactive" : "active") as BotStatus,
        }));
      },
      updateBotNode(botId, nodeId, updater) {
        updateBot(botId, (bot) => ({
          ...bot,
          nodes: bot.nodes.map((node) => (node.id === nodeId ? updater(node) : node)),
        }));
      },
      updateBotNodePosition(botId, nodeId, position) {
        updateBot(botId, (bot) => ({
          ...bot,
          nodes: bot.nodes.map((node) =>
            node.id === nodeId ? { ...node, position } : node,
          ),
        }));
      },
      updateSettings(patch) {
        setState((current) => ({
          ...current,
          settings: {
            ...current.settings,
            ...patch,
          },
        }));
      },
      updateWidgetAppearance(patch) {
        setState((current) => ({
          ...current,
          widgetAppearance: {
            ...current.widgetAppearance,
            ...patch,
          },
        }));
      },
    }),
    [hydrated, state],
  );

  return <ChatDockContext.Provider value={value}>{children}</ChatDockContext.Provider>;
}

export function useChatDock() {
  const context = useContext(ChatDockContext);

  if (!context) {
    throw new Error("useChatDock must be used inside ChatDockProvider.");
  }

  return context;
}
