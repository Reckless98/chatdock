"use client";

import { useMemo } from "react";
import { CodeBlock } from "@/components/code-block";
import { PageIntro } from "@/components/page-intro";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { generateEmbedSnippets } from "@/lib/embed";
import { useChatDock } from "@/lib/store";

export function DocsPage() {
  const { state } = useChatDock();
  const primaryBot = state.bots[0];
  const snippets = useMemo(
    () => generateEmbedSnippets(primaryBot, state.widgetAppearance),
    [primaryBot, state.widgetAppearance],
  );

  const webhookPayload = `{
  "event": "conversation.resolved",
  "botId": "${primaryBot.id}",
  "conversationId": "conv_01J7E4M4",
  "path": "billing > invoice copy > solved",
  "messages": 6,
  "resolvedAt": "2026-04-07T14:32:18.000Z"
}`;

  const sdkSample = `import { ChatDockWidget } from "@chatdock/react";

export default function App() {
  return (
    <ChatDockWidget
      botId="${primaryBot.id}"
      apiBaseUrl="https://your-domain.com/api"
      theme={{ primary: "${state.widgetAppearance.primaryColor}" }}
    />
  );
}`;

  return (
    <>
      <PageIntro
        badge={<Badge>Integration docs</Badge>}
        description="API surfaces, webhook events, and SDK examples for getting ChatDock into a real product without the usual mystery meat."
        title="Everything needed to wire ChatDock into your stack."
      />

      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-6">
          <Card className="rounded-[32px]">
            <CardHeader>
              <Badge variant="muted">REST API</Badge>
              <CardTitle>Core endpoints</CardTitle>
              <CardDescription>
                The builder defines the flow. Your runtime can still read config and post transcript events through HTTP.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm leading-7 text-muted-foreground">
              <div className="rounded-[22px] border border-border bg-card px-4 py-3">
                <p className="font-medium text-foreground">GET /api/v1/bots/:botId/config</p>
                Read the flow definition and widget config for a bot.
              </div>
              <div className="rounded-[22px] border border-border bg-card px-4 py-3">
                <p className="font-medium text-foreground">POST /api/v1/conversations</p>
                Start a conversation session and return the first runtime state.
              </div>
              <div className="rounded-[22px] border border-border bg-card px-4 py-3">
                <p className="font-medium text-foreground">POST /api/v1/conversations/:id/messages</p>
                Push a user message or button response through the selected bot backend.
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-[32px]">
            <CardHeader>
              <Badge variant="muted">Webhook events</Badge>
              <CardTitle>Useful event hooks</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm leading-7 text-muted-foreground">
              <div className="rounded-[22px] border border-border bg-card px-4 py-3">
                `conversation.started`, `conversation.resolved`, `conversation.escalated`
              </div>
              <div className="rounded-[22px] border border-border bg-card px-4 py-3">
                `lead.captured`, `message.failed`, `backend.timeout`
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <CodeBlock code={snippets.scriptTag} language="html" />
          <CodeBlock code={sdkSample} language="tsx" />
          <CodeBlock code={webhookPayload} language="json" />
        </div>
      </div>
    </>
  );
}
