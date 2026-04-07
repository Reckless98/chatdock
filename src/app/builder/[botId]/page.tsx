import { notFound } from "next/navigation";
import { BuilderPage } from "@/components/pages/builder-page";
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
    return createMetadata("Builder", "Edit chatbot flows in the ChatDock builder.");
  }

  return createMetadata(`${bot.name} builder`, `Edit the ${bot.name} flow graph and preview widget behavior.`);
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

  return <BuilderPage botId={botId} />;
}
