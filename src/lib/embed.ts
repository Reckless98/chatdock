import type { Bot, WidgetAppearance } from "@/lib/types";

export function generateEmbedSnippets(bot: Bot, appearance: WidgetAppearance) {
  const scriptTag = `<script
  src="https://your-domain.com/widget.js"
  data-bot-id="${bot.id}"
  data-position="${appearance.position}"
  data-theme-color="${appearance.primaryColor}"
  async
></script>`;

  const reactComponent = `import { ChatDockWidget } from "@chatdock/react";

export function SupportWidget() {
  return (
    <ChatDockWidget
      botId="${bot.id}"
      apiBaseUrl="https://your-domain.com/api"
      position="${appearance.position}"
      theme={{ primary: "${appearance.primaryColor}" }}
    />
  );
}`;

  const apiReference = `GET /api/v1/bots/${bot.id}/config
POST /api/v1/conversations
POST /api/v1/conversations/:id/messages
POST /api/v1/webhooks/events`;

  return {
    apiReference,
    reactComponent,
    scriptTag,
  };
}
