import { BotsPage } from "@/components/pages/bots-page";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata(
  "Bots",
  "Bot list dashboard with status toggles, message counts, and quick analytics links.",
);

export default function Page() {
  return <BotsPage />;
}
