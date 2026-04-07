"use client";

import { useMemo, useState } from "react";
import { CodeBlock } from "@/components/code-block";
import { PageIntro } from "@/components/page-intro";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { generateEmbedSnippets } from "@/lib/embed";
import { useChatDock } from "@/lib/store";

export function EmbedPage() {
  const { state } = useChatDock();
  const [selectedBotId, setSelectedBotId] = useState(state.bots[0]?.id ?? "");
  const selectedBot = state.bots.find((bot) => bot.id === selectedBotId) ?? state.bots[0];
  const snippets = useMemo(
    () => generateEmbedSnippets(selectedBot, state.widgetAppearance),
    [selectedBot, state.widgetAppearance],
  );

  return (
    <>
      <PageIntro
        badge={<Badge>Embed generator</Badge>}
        description="Pick a bot, copy the snippet, and drop the widget into any site. The same flow can also be consumed through a React wrapper or REST API."
        title="Generate embeds without reverse-engineering your own widget shell."
      />

      <div className="mb-6 max-w-sm">
        <label className="grid gap-2 text-sm text-muted-foreground">
          Bot
          <select
            className="h-11 rounded-2xl border border-border bg-card px-4 text-sm text-foreground"
            value={selectedBotId}
            onChange={(event) => setSelectedBotId(event.target.value)}
          >
            {state.bots.map((bot) => (
              <option key={bot.id} value={bot.id}>
                {bot.name}
              </option>
            ))}
          </select>
        </label>
      </div>

      <Tabs defaultValue="script">
        <TabsList>
          <TabsTrigger value="script">Script tag</TabsTrigger>
          <TabsTrigger value="react">React component</TabsTrigger>
          <TabsTrigger value="api">API reference</TabsTrigger>
        </TabsList>
        <TabsContent value="script">
          <CodeBlock code={snippets.scriptTag} language="html" />
        </TabsContent>
        <TabsContent value="react">
          <CodeBlock code={snippets.reactComponent} language="tsx" />
        </TabsContent>
        <TabsContent value="api">
          <CodeBlock code={snippets.apiReference} language="http" />
        </TabsContent>
      </Tabs>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        <Card className="rounded-[30px]">
          <CardHeader>
            <Badge variant="muted">1</Badge>
            <CardTitle className="mt-4">Choose the bot</CardTitle>
          </CardHeader>
          <CardContent className="text-sm leading-7 text-muted-foreground">
            Route the widget to a support bot, a lead-capture flow, or a role-aware onboarding guide.
          </CardContent>
        </Card>
        <Card className="rounded-[30px]">
          <CardHeader>
            <Badge variant="muted">2</Badge>
            <CardTitle className="mt-4">Drop in the snippet</CardTitle>
          </CardHeader>
          <CardContent className="text-sm leading-7 text-muted-foreground">
            Use the script tag for generic websites or wrap the widget directly in React if you want tighter control.
          </CardContent>
        </Card>
        <Card className="rounded-[30px]">
          <CardHeader>
            <Badge variant="muted">3</Badge>
            <CardTitle className="mt-4">Hook up AI later</CardTitle>
          </CardHeader>
          <CardContent className="text-sm leading-7 text-muted-foreground">
            Keep the embed surface stable and switch the backend from rule-based to OpenAI or your own API from settings.
          </CardContent>
        </Card>
      </div>
    </>
  );
}
