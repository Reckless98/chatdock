"use client";

import Link from "next/link";
import { PencilRuler, Rocket, WandSparkles } from "lucide-react";
import { FlowBuilder } from "@/components/builder/flow-builder";
import { PageIntro } from "@/components/page-intro";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useChatDock } from "@/lib/store";

export function BuilderPage({ botId }: { botId?: string }) {
  const { state } = useChatDock();
  const currentBotId = botId ?? state.bots.find((bot) => bot.status === "active")?.id ?? state.bots[0]?.id;
  const currentBot = state.bots.find((bot) => bot.id === currentBotId) ?? state.bots[0];

  return (
    <>
      <PageIntro
        actions={
          <>
            <Button asChild variant="outline">
              <Link href="/bots">
                <Rocket />
                Bot dashboard
              </Link>
            </Button>
            <Button asChild>
              <Link href="/customize">
                <WandSparkles />
                Tune widget
              </Link>
            </Button>
          </>
        }
        badge={<Badge>Visual flow builder</Badge>}
        description="Edit nodes, drag the canvas around, and preview the same widget state the landing page is using."
        title="Shape conversations without burying the widget under enterprise leftovers."
      />

      <div className="mb-8 flex flex-wrap gap-3">
        {state.bots.map((bot) => (
          <Button
            key={bot.id}
            asChild
            variant={bot.id === currentBot.id ? "default" : "outline"}
          >
            <Link href={`/builder/${bot.id}`}>
              <PencilRuler />
              {bot.name}
            </Link>
          </Button>
        ))}
      </div>

      <FlowBuilder botId={currentBot.id} />
    </>
  );
}
