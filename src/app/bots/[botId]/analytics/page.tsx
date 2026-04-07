import { notFound } from "next/navigation";
import { AnalyticsPage } from "@/components/pages/analytics-page";
import { getMockBot } from "@/lib/mock-data";
import { createMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ botId: string }>;
}) {
  const { botId } = await params;
  const bot = getMockBot(botId);

  if (!bot) {
    return createMetadata("Analytics", "Bot analytics for ChatDock.");
  }

  return createMetadata(`${bot.name} analytics`, `Conversation metrics and route insights for ${bot.name}.`);
}

export default async function Page({
  params,
}: {
  params: Promise<{ botId: string }>;
}) {
  const { botId } = await params;

  if (!getMockBot(botId)) {
    notFound();
  }

  return <AnalyticsPage botId={botId} />;
}
