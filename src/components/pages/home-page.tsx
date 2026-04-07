"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Bot,
  ChartSpline,
  Layers3,
  PlugZap,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";
import { ChatWidget } from "@/components/chat/chat-widget";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useChatDock } from "@/lib/store";
import { formatDuration, formatNumber } from "@/lib/utils";

const features = [
  {
    copy: "Drag message, question, action, API, and condition nodes into a clean canvas without pulling in a whole CRM.",
    icon: Workflow,
    title: "Visual flow builder",
  },
  {
    copy: "Ship a real floating widget, tune the look, then hand the same config to a script tag or React component.",
    icon: Layers3,
    title: "Widget-first customization",
  },
  {
    copy: "Stay rule-based for free, or swap in OpenAI and custom backends whenever the workflow deserves it.",
    icon: PlugZap,
    title: "AI upgrade path",
  },
  {
    copy: "Keep the data in your stack, point transcripts at your webhook, and stop renting support logic from bloated chat suites.",
    icon: ShieldCheck,
    title: "Self-hosted and API-first",
  },
];

export function HomePage() {
  const { state } = useChatDock();
  const activeBot = state.bots.find((bot) => bot.status === "active") ?? state.bots[0];
  const totalMessages = state.bots.reduce((sum, bot) => sum + bot.messageCount, 0);
  const averageResolution = Math.round(
    state.bots.reduce((sum, bot) => sum + bot.resolutionRate, 0) / state.bots.length,
  );

  return (
    <>
      <section className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="surface noise-mask relative overflow-hidden rounded-[36px] p-8 sm:p-10"
          initial={{ opacity: 0, y: 24 }}
        >
          <Badge>Self-hosted chatbot builder</Badge>
          <h1 className="mt-6 max-w-3xl font-display text-5xl font-bold tracking-tight text-foreground sm:text-6xl">
            Build the widget your product actually needs.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
            ChatDock keeps the useful parts of Intercom-style chat without the extra baggage.
            Build rule-based flows, ship a clean widget, and plug in real AI only where it earns its keep.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/builder">Open the builder</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/embed">Generate embed code</Link>
            </Button>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <div className="rounded-[28px] border border-border bg-card px-5 py-4">
              <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                Active bots
              </p>
              <p className="mt-3 font-display text-3xl font-semibold">
                {state.bots.filter((bot) => bot.status === "active").length}
              </p>
            </div>
            <div className="rounded-[28px] border border-border bg-card px-5 py-4">
              <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                Messages routed
              </p>
              <p className="mt-3 font-display text-3xl font-semibold">
                {formatNumber(totalMessages)}
              </p>
            </div>
            <div className="rounded-[28px] border border-border bg-card px-5 py-4">
              <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                Avg resolution
              </p>
              <p className="mt-3 font-display text-3xl font-semibold">
                {averageResolution}%
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="grid gap-6"
          initial={{ opacity: 0, y: 24 }}
          transition={{ delay: 0.08 }}
        >
          <Card className="rounded-[34px]">
            <CardHeader>
              <Badge variant="success">Live sample</Badge>
              <CardTitle>{activeBot.name}</CardTitle>
              <CardDescription>{activeBot.description}</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4">
              <div className="rounded-[28px] border border-border bg-card p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Conversations</span>
                  <span className="font-semibold">{formatNumber(activeBot.conversations)}</span>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Response time</span>
                  <span className="font-semibold">{formatDuration(activeBot.avgResponseTimeMs)}</span>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Flow nodes</span>
                  <span className="font-semibold">{activeBot.nodes.length}</span>
                </div>
              </div>
              <div className="rounded-[28px] border border-border bg-card p-4">
                <p className="text-sm text-muted-foreground">
                  Bottom-right widget on this page is running the same rule-based flow shown in the builder.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Badge variant="muted">Rule-based</Badge>
                  <Badge variant="muted">localStorage</Badge>
                  <Badge variant="muted">AI-ready</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-[34px]">
            <CardHeader>
              <Badge variant="muted">What ships fast</Badge>
              <CardTitle>Lean SaaS surface</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 text-sm text-muted-foreground">
              <div className="flex items-start gap-3 rounded-[22px] border border-border bg-card px-4 py-3">
                <Bot className="mt-0.5 text-primary" />
                Bot dashboard with status toggles, quick stats, and analytics links.
              </div>
              <div className="flex items-start gap-3 rounded-[22px] border border-border bg-card px-4 py-3">
                <ChartSpline className="mt-0.5 text-primary" />
                Conversation trends, popular paths, and response-time signals without leaving the product.
              </div>
              <div className="flex items-start gap-3 rounded-[22px] border border-border bg-card px-4 py-3">
                <Sparkles className="mt-0.5 text-primary" />
                One config surface for rule-based flows now and real AI backends later.
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </section>

      <section className="mt-16">
        <div className="mb-8 flex items-center justify-between gap-4">
          <div>
            <Badge variant="muted">Core features</Badge>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight">
              Everything your widget needs, minus the clutter
            </h2>
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              animate={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 18 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className="h-full rounded-[30px]">
                <CardHeader>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <feature.icon className="h-5 w-5" />
                  </div>
                  <CardTitle className="mt-4 text-2xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-sm leading-7 text-muted-foreground">
                  {feature.copy}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mt-16 grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <Card className="rounded-[34px]">
          <CardHeader>
            <Badge>How it fits together</Badge>
            <CardTitle className="mt-4 text-3xl">Builder, widget, and backend in one loop</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 text-sm leading-7 text-muted-foreground">
            <div className="rounded-[24px] border border-border bg-card p-4">
              <p className="font-medium text-foreground">1. Model the conversation</p>
              <p className="mt-2">
                Start with rule-based nodes so support, onboarding, and lead capture work predictably from day one.
              </p>
            </div>
            <div className="rounded-[24px] border border-border bg-card p-4">
              <p className="font-medium text-foreground">2. Match the product surface</p>
              <p className="mt-2">
                Tweak the bubble, placement, welcome copy, avatar feel, and embed snippet without leaving the app.
              </p>
            </div>
            <div className="rounded-[24px] border border-border bg-card p-4">
              <p className="font-medium text-foreground">3. Plug in real AI later</p>
              <p className="mt-2">
                Wire OpenAI or your own API from settings when the flow needs free-form reasoning or data-backed responses.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-[34px]">
          <CardHeader>
            <Badge variant="muted">For teams that build fast</Badge>
            <CardTitle className="mt-4 text-3xl">No lock-in tax</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm leading-7 text-muted-foreground">
            <p>
              Existing chat tools love bundling help desks, campaigns, inboxes, and a bill that grows faster than the product.
              ChatDock stays focused on the widget and the routing layer.
            </p>
            <div className="rounded-[24px] border border-border bg-card p-4">
              <p className="font-medium text-foreground">What stays yours</p>
              <ul className="mt-3 space-y-2">
                <li>Flow logic and branching rules</li>
                <li>Widget presentation and embed surface</li>
                <li>Webhook ownership and backend model selection</li>
              </ul>
            </div>
            <Button asChild className="w-full" size="lg">
              <Link href="/pricing">Compare plans</Link>
            </Button>
          </CardContent>
        </Card>
      </section>

      <ChatWidget appearance={state.widgetAppearance} bot={activeBot} fixed />
    </>
  );
}
