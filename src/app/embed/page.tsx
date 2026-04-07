import { EmbedPage } from "@/components/pages/embed-page";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata(
  "Embed",
  "Generate embed snippets for script tags, React apps, and ChatDock runtime APIs.",
);

export default function Page() {
  return <EmbedPage />;
}
