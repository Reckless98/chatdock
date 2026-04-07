import { SettingsPage } from "@/components/pages/settings-page";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata(
  "Settings",
  "Configure AI backends, webhooks, and team handoff settings for ChatDock.",
);

export default function Page() {
  return <SettingsPage />;
}
