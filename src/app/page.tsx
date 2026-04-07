import { HomePage } from "@/components/pages/home-page";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata(
  "ChatDock",
  "Self-hosted chatbot builder with visual flows, live widget previews, and an upgrade path to real AI backends.",
);

export default function Page() {
  return <HomePage />;
}
