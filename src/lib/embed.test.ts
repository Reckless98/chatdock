import { describe, expect, it } from "vitest";
import { generateEmbedSnippets } from "@/lib/embed";
import { defaultWidgetAppearance, mockBots } from "@/lib/mock-data";

describe("embed snippets", () => {
  it("includes the selected bot id and theme color in the script snippet", () => {
    const snippets = generateEmbedSnippets(mockBots[1], defaultWidgetAppearance);

    expect(snippets.scriptTag).toContain('data-bot-id="lead-capture-bot"');
    expect(snippets.scriptTag).toContain(defaultWidgetAppearance.primaryColor);
  });

  it("returns a react wrapper and API reference", () => {
    const snippets = generateEmbedSnippets(mockBots[2], defaultWidgetAppearance);

    expect(snippets.reactComponent).toContain("ChatDockWidget");
    expect(snippets.apiReference).toContain("GET /api/v1/bots/faq-bot/config");
  });
});
