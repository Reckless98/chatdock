import { DocsPage } from "@/components/pages/docs-page";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata(
  "Docs",
  "Integration docs for ChatDock covering REST APIs, webhook events, and SDK usage.",
);

export default function Page() {
  return <DocsPage />;
}
