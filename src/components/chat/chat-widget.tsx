"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Bot, LoaderCircle, RotateCcw, SendHorizontal, Sparkles } from "lucide-react";
import { useCallback, useMemo, useRef, useState } from "react";
import { ChatDockLogo } from "@/components/chatdock-logo";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { getNodeById, getStartNode, runFlowUntilPause } from "@/lib/flow-engine";
import { useChatDock } from "@/lib/store";
import type { Bot as BotConfig, QuestionNode, WidgetAppearance } from "@/lib/types";
import { cn } from "@/lib/utils";

function withAlpha(hex: string, alpha: string) {
  return `${hex}${alpha}`;
}

function wait(ms: number) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

function getInitialConversation(bot: BotConfig, forceOpen: boolean) {
  if (!forceOpen) {
    return null;
  }

  const startNodeId = getStartNode(bot)?.id;
  return startNodeId ? runFlowUntilPause(bot, startNodeId, {}) : null;
}

export function ChatWidget({
  appearance,
  bot,
  className,
  fixed = false,
  forceOpen = false,
}: {
  appearance: WidgetAppearance;
  bot: BotConfig;
  className?: string;
  fixed?: boolean;
  forceOpen?: boolean;
}) {
  const { recordBotEngagement } = useChatDock();
  const [isOpen, setIsOpen] = useState(forceOpen);
  const [messages, setMessages] = useState<ReturnType<typeof runFlowUntilPause>["events"]>(
    () => getInitialConversation(bot, forceOpen)?.events ?? [],
  );
  const [answers, setAnswers] = useState<Record<string, string>>(
    () => getInitialConversation(bot, forceOpen)?.answers ?? {},
  );
  const [questionId, setQuestionId] = useState<string | undefined>(
    () => getInitialConversation(bot, forceOpen)?.pauseNodeId,
  );
  const [isTyping, setIsTyping] = useState(false);
  const runToken = useRef(0);

  const currentQuestion = useMemo(() => {
    if (!questionId) {
      return undefined;
    }

    const node = getNodeById(bot, questionId);
    return node?.type === "question" ? node : undefined;
  }, [bot, questionId]) as QuestionNode | undefined;

  const bubbleClasses =
    appearance.bubbleStyle === "solid"
      ? "border-transparent shadow-[0_24px_48px_rgba(109,74,255,0.28)]"
      : appearance.bubbleStyle === "outline"
        ? "border border-primary/25 bg-card"
        : "border border-white/30 bg-card shadow-[0_22px_60px_rgba(109,74,255,0.16)]";

  const playFlow = useCallback(
    async (startNodeId?: string, selectedChoiceId?: string) => {
      const runId = Date.now();
      runToken.current = runId;
      const effectiveStartNodeId = startNodeId ?? getStartNode(bot)?.id;

      if (!effectiveStartNodeId) {
        return;
      }

      setIsTyping(true);
      const result = runFlowUntilPause(bot, effectiveStartNodeId, answers, selectedChoiceId);

      if (selectedChoiceId) {
        recordBotEngagement(bot.id, 1, false);
      }

      for (const event of result.events) {
        await wait(event.kind === "assistant" ? 240 : 140);

        if (runToken.current !== runId) {
          return;
        }

        setMessages((current) => [...current, event]);
      }

      if (runToken.current !== runId) {
        return;
      }

      setAnswers(result.answers);
      setQuestionId(result.pauseNodeId);
      setIsTyping(false);

      if (result.completed) {
        recordBotEngagement(bot.id, 0, true);
      }
    },
    [answers, bot, recordBotEngagement],
  );

  const handleReset = () => {
    runToken.current += 1;
    setIsTyping(false);

    if (forceOpen) {
      const startNodeId = getStartNode(bot)?.id;
      const result = startNodeId ? runFlowUntilPause(bot, startNodeId, {}) : null;
      setMessages(result?.events ?? []);
      setAnswers(result?.answers ?? {});
      setQuestionId(result?.pauseNodeId);
      return;
    }

    setMessages([]);
    setAnswers({});
    setQuestionId(undefined);
  };

  const panel = (
    <motion.div
      animate={{ opacity: 1, y: 0 }}
      className={cn("surface relative w-[360px] rounded-[30px]", bubbleClasses, className)}
      exit={{ opacity: 0, y: 14 }}
      initial={{ opacity: 0, y: 14 }}
    >
      <div
        className="rounded-t-[30px] px-5 py-4 text-white"
        style={{
          background: `linear-gradient(135deg, ${appearance.primaryColor}, ${appearance.accentColor})`,
        }}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <Avatar className="border-white/30 bg-white/15">
              <AvatarFallback className="bg-white/15 text-white" label={appearance.botName} />
            </Avatar>
            <div>
              <p className="font-display text-lg font-semibold">{appearance.botName}</p>
              <p className="text-sm text-white/80">{appearance.tagline}</p>
            </div>
          </div>
          <Button
            className="h-9 rounded-full border-white/20 bg-white/12 px-3 text-white hover:bg-white/18"
            onClick={handleReset}
            variant="ghost"
          >
            <RotateCcw />
          </Button>
        </div>
        <p className="mt-4 rounded-2xl bg-white/12 px-4 py-3 text-sm leading-6 text-white/90">
          {appearance.welcomeMessage}
        </p>
      </div>
      <div className="flex h-[410px] flex-col">
        <div className="hide-scrollbar flex-1 space-y-3 overflow-y-auto px-4 py-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                "max-w-[86%] rounded-3xl px-4 py-3 text-sm leading-6",
                message.kind === "assistant" &&
                  "rounded-bl-md bg-muted text-foreground",
                message.kind === "user" &&
                  "ml-auto rounded-br-md text-white",
                message.kind === "system" &&
                  "border border-primary/15 bg-primary/10 text-primary",
              )}
              style={
                message.kind === "user"
                  ? { backgroundColor: appearance.primaryColor }
                  : undefined
              }
            >
              {message.text}
            </div>
          ))}
          {isTyping ? (
            <div className="inline-flex items-center gap-2 rounded-full bg-muted px-4 py-2 text-sm text-muted-foreground">
              <LoaderCircle className="animate-spin" />
              Thinking through the next step...
            </div>
          ) : null}
        </div>
        <div className="border-t border-border px-4 py-4">
          {currentQuestion ? (
            <div className="flex flex-wrap gap-2">
              {currentQuestion.config.choices.map((choice) => (
                <button
                  key={choice.id}
                  className="rounded-full border px-3 py-2 text-sm font-medium transition hover:-translate-y-0.5"
                  onClick={() => void playFlow(currentQuestion.id, choice.id)}
                  style={{
                    backgroundColor: withAlpha(appearance.primaryColor, "10"),
                    borderColor: withAlpha(appearance.primaryColor, "2a"),
                    color: appearance.primaryColor,
                  }}
                >
                  {choice.label}
                </button>
              ))}
            </div>
          ) : (
            <div className="flex items-center gap-3 rounded-[24px] border border-border bg-card px-4 py-3 text-sm text-muted-foreground">
              <Sparkles className="text-primary" />
              This widget is running the live rule-based flow from the builder.
              <SendHorizontal className="ml-auto text-primary/60" />
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );

  return (
    <div
      className={cn(
        fixed &&
          "pointer-events-none fixed bottom-6 z-40 flex w-[360px] flex-col items-end gap-4",
        fixed && appearance.position === "bottom-left" && "left-6",
        fixed && appearance.position === "bottom-right" && "right-6",
      )}
    >
      <AnimatePresence initial={false}>
        {forceOpen || isOpen ? (
          <div className={cn(fixed && "pointer-events-auto")}>{panel}</div>
        ) : null}
      </AnimatePresence>
      {!forceOpen ? (
        <Button
          className={cn(
            "pointer-events-auto h-14 rounded-full px-5 py-6 text-base shadow-[0_20px_44px_rgba(109,74,255,0.3)]",
            fixed && "mt-2",
          )}
          onClick={() => {
            const nextOpen = !isOpen;
            setIsOpen(nextOpen);

            if (nextOpen && messages.length === 0 && !questionId && !isTyping) {
              void playFlow();
            }
          }}
          style={{
            backgroundColor: appearance.primaryColor,
            color: "#fff",
          }}
        >
          {isOpen ? <Bot /> : <ChatDockLogo compact className="gap-2 [&_span]:hidden" />}
          {isOpen ? "Hide widget" : "Try the live widget"}
        </Button>
      ) : null}
    </div>
  );
}
