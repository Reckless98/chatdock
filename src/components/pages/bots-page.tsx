"use client";

import Link from "next/link";
import { Activity, Bot, MessageSquare, Signal, Sparkles } from "lucide-react";
import { MetricCard } from "@/components/metric-card";
import { PageIntro } from "@/components/page-intro";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { validateFlow } from "@/lib/flow-engine";
import { useChatDock } from "@/lib/store";
import { formatDate, formatDuration, formatNumber } from "@/lib/utils";

export function BotsPage() {
  const { state, toggleBotStatus } = useChatDock();
  const totalMessages = state.bots.reduce((sum, bot) => sum + bot.messageCount, 0);
  const averageResponse = Math.round(
    state.bots.reduce((sum, bot) => sum + bot.avgResponseTimeMs, 0) / state.bots.length,
  );
  const activeBots = state.bots.filter((bot) => bot.status === "active").length;
  const averageResolution = Math.round(
    state.bots.reduce((sum, bot) => sum + bot.resolutionRate, 0) / state.bots.length,
  );

  return (
    <>
      <PageIntro
        actions={
          <>
            <Button asChild variant="outline">
              <Link href="/embed">Embed generator</Link>
            </Button>
            <Button asChild>
              <Link href="/builder">Open builder</Link>
            </Button>
          </>
        }
        badge={<Badge>Bot dashboard</Badge>}
        description="Flip bots on or off, inspect message volume, and jump straight into the flow or analytics view."
        title="A clean dashboard for every bot you’re shipping."
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          helper="Bots ready to route visitors now."
          icon={<Bot className="h-5 w-5" />}
          label="Active bots"
          value={`${activeBots}/${state.bots.length}`}
        />
        <MetricCard
          helper="Cumulative messages across all sample flows."
          icon={<MessageSquare className="h-5 w-5" />}
          label="Messages"
          value={formatNumber(totalMessages)}
        />
        <MetricCard
          helper="Average resolution rate across the current fleet."
          icon={<Signal className="h-5 w-5" />}
          label="Resolution"
          value={`${averageResolution}%`}
        />
        <MetricCard
          helper="Average first reply speed from the analytics snapshots."
          icon={<Sparkles className="h-5 w-5" />}
          label="Response time"
          value={formatDuration(averageResponse)}
        />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {state.bots.map((bot) => {
          const validation = validateFlow(bot);

          return (
            <Card key={bot.id} className="rounded-[32px]">
              <CardHeader className="flex-row items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge>{bot.category}</Badge>
                    <Badge variant={bot.status === "active" ? "success" : "muted"}>
                      {bot.status}
                    </Badge>
                  </div>
                  <CardTitle className="mt-4">{bot.name}</CardTitle>
                  <CardDescription className="mt-2">{bot.description}</CardDescription>
                </div>
                <Switch
                  checked={bot.status === "active"}
                  onCheckedChange={() => toggleBotStatus(bot.id)}
                />
              </CardHeader>
              <CardContent className="grid gap-5">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-[24px] border border-border bg-card p-4">
                    <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                      Created
                    </p>
                    <p className="mt-2 font-semibold text-foreground">{formatDate(bot.createdAt)}</p>
                  </div>
                  <div className="rounded-[24px] border border-border bg-card p-4">
                    <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                      Message count
                    </p>
                    <p className="mt-2 font-semibold text-foreground">{formatNumber(bot.messageCount)}</p>
                  </div>
                  <div className="rounded-[24px] border border-border bg-card p-4">
                    <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                      Conversations
                    </p>
                    <p className="mt-2 font-semibold text-foreground">{formatNumber(bot.conversations)}</p>
                  </div>
                  <div className="rounded-[24px] border border-border bg-card p-4">
                    <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                      Validation
                    </p>
                    <p className="mt-2 font-semibold text-foreground">
                      {validation.issues.length ? `${validation.issues.length} checks` : "Healthy"}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <Button asChild>
                    <Link href={`/builder/${bot.id}`}>Edit flow</Link>
                  </Button>
                  <Button asChild variant="outline">
                    <Link href={`/bots/${bot.id}/analytics`}>
                      <Activity />
                      Analytics
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </>
  );
}
