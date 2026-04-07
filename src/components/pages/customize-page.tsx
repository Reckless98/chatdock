"use client";

import { Palette, Sparkles, WandSparkles } from "lucide-react";
import { ChatWidget } from "@/components/chat/chat-widget";
import { PageIntro } from "@/components/page-intro";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useChatDock } from "@/lib/store";

const presets = [
  { accent: "#c7a7ff", primary: "#6d4aff", title: "Dock Violet" },
  { accent: "#7dd3fc", primary: "#2563eb", title: "Deep Blue" },
  { accent: "#86efac", primary: "#059669", title: "Support Mint" },
];

export function CustomizePage() {
  const { state, updateWidgetAppearance } = useChatDock();
  const activeBot = state.bots.find((bot) => bot.status === "active") ?? state.bots[0];

  return (
    <>
      <PageIntro
        actions={
          <Button asChild>
            <a href="#widget-preview">Jump to preview</a>
          </Button>
        }
        badge={<Badge>Widget customizer</Badge>}
        description="Adjust the bubble, copy, position, and tone in real time. Everything persists in localStorage so the rest of the app stays in sync."
        title="Tune the widget until it looks like it belongs in your product."
      />

      <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <Card className="rounded-[32px]">
          <CardHeader>
            <Badge variant="muted">Appearance</Badge>
            <CardTitle>Color, position, and voice</CardTitle>
            <CardDescription>
              These controls update the shared widget config used by the landing page and previews.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2 text-sm text-muted-foreground">
                Primary color
                <Input
                  type="color"
                  value={state.widgetAppearance.primaryColor}
                  onChange={(event) =>
                    updateWidgetAppearance({ primaryColor: event.target.value })
                  }
                />
              </label>
              <label className="grid gap-2 text-sm text-muted-foreground">
                Accent color
                <Input
                  type="color"
                  value={state.widgetAppearance.accentColor}
                  onChange={(event) =>
                    updateWidgetAppearance({ accentColor: event.target.value })
                  }
                />
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <label className="grid gap-2 text-sm text-muted-foreground">
                Position
                <select
                  className="h-11 rounded-2xl border border-border bg-card px-4 text-sm text-foreground"
                  value={state.widgetAppearance.position}
                  onChange={(event) =>
                    updateWidgetAppearance({
                      position: event.target.value as "bottom-left" | "bottom-right",
                    })
                  }
                >
                  <option value="bottom-right">Bottom right</option>
                  <option value="bottom-left">Bottom left</option>
                </select>
              </label>
              <label className="grid gap-2 text-sm text-muted-foreground">
                Bubble style
                <select
                  className="h-11 rounded-2xl border border-border bg-card px-4 text-sm text-foreground"
                  value={state.widgetAppearance.bubbleStyle}
                  onChange={(event) =>
                    updateWidgetAppearance({
                      bubbleStyle: event.target.value as "outline" | "soft" | "solid",
                    })
                  }
                >
                  <option value="soft">Soft</option>
                  <option value="solid">Solid</option>
                  <option value="outline">Outline</option>
                </select>
              </label>
              <label className="grid gap-2 text-sm text-muted-foreground">
                Avatar style
                <select
                  className="h-11 rounded-2xl border border-border bg-card px-4 text-sm text-foreground"
                  value={state.widgetAppearance.avatarStyle}
                  onChange={(event) =>
                    updateWidgetAppearance({
                      avatarStyle: event.target.value as "dock" | "pulse" | "spark",
                    })
                  }
                >
                  <option value="dock">Dock</option>
                  <option value="spark">Spark</option>
                  <option value="pulse">Pulse</option>
                </select>
              </label>
            </div>

            <label className="grid gap-2 text-sm text-muted-foreground">
              Bot label
              <Input
                value={state.widgetAppearance.botName}
                onChange={(event) =>
                  updateWidgetAppearance({ botName: event.target.value })
                }
              />
            </label>
            <label className="grid gap-2 text-sm text-muted-foreground">
              Tagline
              <Input
                value={state.widgetAppearance.tagline}
                onChange={(event) =>
                  updateWidgetAppearance({ tagline: event.target.value })
                }
              />
            </label>
            <label className="grid gap-2 text-sm text-muted-foreground">
              Welcome message
              <Textarea
                value={state.widgetAppearance.welcomeMessage}
                onChange={(event) =>
                  updateWidgetAppearance({ welcomeMessage: event.target.value })
                }
              />
            </label>

            <div className="grid gap-3">
              <p className="text-sm font-medium text-foreground">Color presets</p>
              <div className="grid gap-3 sm:grid-cols-3">
                {presets.map((preset) => (
                  <button
                    key={preset.title}
                    className="rounded-[24px] border border-border bg-card p-4 text-left transition hover:-translate-y-0.5"
                    onClick={() =>
                      updateWidgetAppearance({
                        accentColor: preset.accent,
                        primaryColor: preset.primary,
                      })
                    }
                  >
                    <div className="flex gap-2">
                      <span
                        className="h-6 w-6 rounded-full"
                        style={{ backgroundColor: preset.primary }}
                      />
                      <span
                        className="h-6 w-6 rounded-full"
                        style={{ backgroundColor: preset.accent }}
                      />
                    </div>
                    <p className="mt-3 font-medium text-foreground">{preset.title}</p>
                  </button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <div id="widget-preview" className="space-y-6">
          <Card className="rounded-[32px]">
            <CardHeader>
              <Badge variant="success">Live preview</Badge>
              <CardTitle>Current widget state</CardTitle>
              <CardDescription>
                Previewing {activeBot.name}. Change the style on the left and watch the shell update immediately.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-[24px] border border-border bg-card px-4 py-4">
                <Palette className="text-primary" />
                <p className="mt-3 font-medium text-foreground">Color palette</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {state.widgetAppearance.primaryColor} / {state.widgetAppearance.accentColor}
                </p>
              </div>
              <div className="rounded-[24px] border border-border bg-card px-4 py-4">
                <Sparkles className="text-primary" />
                <p className="mt-3 font-medium text-foreground">Bubble style</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {state.widgetAppearance.bubbleStyle} with {state.widgetAppearance.avatarStyle} avatar
                </p>
              </div>
              <div className="rounded-[24px] border border-border bg-card px-4 py-4">
                <WandSparkles className="text-primary" />
                <p className="mt-3 font-medium text-foreground">Launcher position</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {state.widgetAppearance.position.replace("-", " ")}
                </p>
              </div>
            </CardContent>
          </Card>

          <ChatWidget appearance={state.widgetAppearance} bot={activeBot} forceOpen />
        </div>
      </div>
    </>
  );
}
