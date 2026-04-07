"use client";

import { KeyRound, PlugZap, Users } from "lucide-react";
import { PageIntro } from "@/components/page-intro";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useChatDock } from "@/lib/store";

export function SettingsPage() {
  const { state, updateSettings } = useChatDock();

  return (
    <>
      <PageIntro
        badge={<Badge>Account settings</Badge>}
        description="Configure the AI backend, webhook destination, and teammate routing details that sit behind the builder."
        title="Point ChatDock at the backend and people who own the real work."
      />

      <div className="grid gap-6 xl:grid-cols-[1fr_0.92fr]">
        <div className="space-y-6">
          <Card className="rounded-[32px]">
            <CardHeader>
              <Badge variant="muted">AI backend</Badge>
              <CardTitle>Runtime configuration</CardTitle>
              <CardDescription>
                Stay rule-based, wire OpenAI, or post messages to your own API.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4">
              <label className="grid gap-2 text-sm text-muted-foreground">
                Backend mode
                <select
                  className="h-11 rounded-2xl border border-border bg-card px-4 text-sm text-foreground"
                  value={state.settings.aiBackend}
                  onChange={(event) =>
                    updateSettings({
                      aiBackend: event.target.value as "custom" | "openai" | "rule-based",
                    })
                  }
                >
                  <option value="rule-based">Rule-based</option>
                  <option value="openai">OpenAI</option>
                  <option value="custom">Custom API</option>
                </select>
              </label>

              <label className="grid gap-2 text-sm text-muted-foreground">
                OpenAI API key
                <Input
                  placeholder="sk-..."
                  type="password"
                  value={state.settings.openAiKey}
                  onChange={(event) =>
                    updateSettings({ openAiKey: event.target.value })
                  }
                />
              </label>
              <label className="grid gap-2 text-sm text-muted-foreground">
                Model
                <Input
                  value={state.settings.openAiModel}
                  onChange={(event) =>
                    updateSettings({ openAiModel: event.target.value })
                  }
                />
              </label>
              <label className="grid gap-2 text-sm text-muted-foreground">
                Custom API URL
                <Input
                  value={state.settings.customApiUrl}
                  onChange={(event) =>
                    updateSettings({ customApiUrl: event.target.value })
                  }
                />
              </label>
              <label className="grid gap-2 text-sm text-muted-foreground">
                System prompt
                <Textarea
                  value={state.settings.systemPrompt}
                  onChange={(event) =>
                    updateSettings({ systemPrompt: event.target.value })
                  }
                />
              </label>
            </CardContent>
          </Card>

          <Card className="rounded-[32px]">
            <CardHeader>
              <Badge variant="muted">Webhooks and handoff</Badge>
              <CardTitle>Delivery settings</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4">
              <label className="grid gap-2 text-sm text-muted-foreground">
                Webhook URL
                <Input
                  value={state.settings.webhookUrl}
                  onChange={(event) =>
                    updateSettings({ webhookUrl: event.target.value })
                  }
                />
              </label>
              <label className="grid gap-2 text-sm text-muted-foreground">
                Transcript mode
                <select
                  className="h-11 rounded-2xl border border-border bg-card px-4 text-sm text-foreground"
                  value={state.settings.transcriptMode}
                  onChange={(event) =>
                    updateSettings({
                      transcriptMode: event.target.value as "local-only" | "webhook",
                    })
                  }
                >
                  <option value="webhook">Webhook</option>
                  <option value="local-only">Local only</option>
                </select>
              </label>
              <label className="grid gap-2 text-sm text-muted-foreground">
                Handoff email
                <Input
                  value={state.settings.handoffEmail}
                  onChange={(event) =>
                    updateSettings({ handoffEmail: event.target.value })
                  }
                />
              </label>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="rounded-[32px]">
            <CardHeader>
              <Badge variant="success">Current runtime</Badge>
              <CardTitle>Backend summary</CardTitle>
              <CardDescription>
                Quick read on how the widget is currently configured.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4">
              <div className="rounded-[24px] border border-border bg-card px-4 py-4">
                <div className="flex items-center gap-3">
                  <PlugZap className="text-primary" />
                  <div>
                    <p className="font-medium text-foreground">Mode</p>
                    <p className="text-sm text-muted-foreground">{state.settings.aiBackend}</p>
                  </div>
                </div>
              </div>
              <div className="rounded-[24px] border border-border bg-card px-4 py-4">
                <div className="flex items-center gap-3">
                  <KeyRound className="text-primary" />
                  <div>
                    <p className="font-medium text-foreground">Transcripts</p>
                    <p className="text-sm text-muted-foreground">{state.settings.transcriptMode}</p>
                  </div>
                </div>
              </div>
              <div className="rounded-[24px] border border-border bg-card px-4 py-4">
                <div className="flex items-center gap-3">
                  <Users className="text-primary" />
                  <div>
                    <p className="font-medium text-foreground">Handoff owner</p>
                    <p className="text-sm text-muted-foreground">{state.settings.handoffEmail}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-[32px]">
            <CardHeader>
              <Badge variant="muted">Team members</Badge>
              <CardTitle>Operators</CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                value={state.settings.teamMembers.join("\n")}
                onChange={(event) =>
                  updateSettings({
                    teamMembers: event.target.value
                      .split("\n")
                      .map((entry) => entry.trim())
                      .filter(Boolean),
                  })
                }
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
