"use client";

import Link from "next/link";
import { Activity, ArrowRight, Clock3, MessagesSquare, Route, TimerReset } from "lucide-react";
import { TrendChart } from "@/components/analytics/trend-chart";
import { MetricCard } from "@/components/metric-card";
import { PageIntro } from "@/components/page-intro";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useChatDock } from "@/lib/store";
import { formatDuration, formatNumber } from "@/lib/utils";

export function AnalyticsPage({ botId }: { botId: string }) {
  const { state } = useChatDock();
  const bot = state.bots.find((item) => item.id === botId);

  if (!bot) {
    return (
      <Card className="rounded-[32px]">
        <CardHeader>
          <CardTitle>Bot not found</CardTitle>
          <CardDescription>
            Head back to the dashboard and pick another bot to inspect.
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <>
      <PageIntro
        actions={
          <>
            <Button asChild variant="outline">
              <Link href={`/builder/${bot.id}`}>Edit flow</Link>
            </Button>
            <Button asChild>
              <Link href="/bots">Back to bots</Link>
            </Button>
          </>
        }
        badge={<Badge>{bot.category} analytics</Badge>}
        description="Conversation volume, popular routes, and response performance for this bot over the last seven days."
        title={`${bot.name} is resolving ${bot.resolutionRate}% of conversations.`}
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          helper="Total completed or in-progress threads."
          icon={<MessagesSquare className="h-5 w-5" />}
          label="Conversations"
          value={formatNumber(bot.conversations)}
        />
        <MetricCard
          helper="Threads that finished without a human jump-in."
          icon={<Route className="h-5 w-5" />}
          label="Resolution rate"
          value={`${bot.resolutionRate}%`}
        />
        <MetricCard
          helper="Average first response from this flow."
          icon={<Clock3 className="h-5 w-5" />}
          label="Avg response"
          value={formatDuration(bot.avgResponseTimeMs)}
        />
        <MetricCard
          helper="Total routed messages for this bot."
          icon={<TimerReset className="h-5 w-5" />}
          label="Message count"
          value={formatNumber(bot.messageCount)}
        />
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-[1fr_1fr]">
        <TrendChart
          label="Conversations"
          metric="conversations"
          points={bot.analytics.trend}
        />
        <TrendChart
          color="#10b981"
          label="Response time"
          metric="responseTime"
          points={bot.analytics.trend}
        />
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-[1fr_0.8fr]">
        <Card className="rounded-[32px]">
          <CardHeader>
            <Badge variant="muted">Popular paths</Badge>
            <CardTitle>Most-used routes</CardTitle>
            <CardDescription>
              These are the paths visitors hit most often before the flow wraps or escalates.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {bot.analytics.popularPaths.map((path) => (
              <div key={path.id} className="rounded-[24px] border border-border bg-card p-4">
                <div className="flex items-center justify-between gap-4">
                  <p className="font-medium text-foreground">{path.label}</p>
                  <span className="text-sm text-muted-foreground">{path.share}%</span>
                </div>
                <div className="mt-3 h-2 rounded-full bg-primary/10">
                  <div
                    className="h-2 rounded-full bg-primary"
                    style={{ width: `${path.share}%` }}
                  />
                </div>
                <p className="mt-3 text-sm text-muted-foreground">
                  Avg duration {path.averageDuration}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="rounded-[32px]">
          <CardHeader>
            <Badge variant="muted">Top questions</Badge>
            <CardTitle>What people ask most</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {bot.analytics.topQuestions.map((question) => (
              <div
                key={question.label}
                className="flex items-center justify-between rounded-[24px] border border-border bg-card px-4 py-4"
              >
                <div>
                  <p className="font-medium text-foreground">{question.label}</p>
                  <p className="mt-1 text-sm text-muted-foreground">Common entry point</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-foreground">{question.count}</p>
                  <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                    uses
                  </p>
                </div>
              </div>
            ))}
            <div className="rounded-[24px] border border-border bg-card p-4 text-sm text-muted-foreground">
              Want to reshape one of these paths? Jump back into the builder and adjust the branching logic directly.
              <div className="mt-3">
                <Button asChild variant="outline">
                  <Link href={`/builder/${bot.id}`}>
                    <Activity />
                    Open builder
                    <ArrowRight />
                  </Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
