import { BuilderPage } from "@/components/pages/builder-page";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata(
  "Builder",
  "Visual chatbot flow builder with draggable nodes, validation checks, and a live widget preview.",
);

export default function Page() {
  return <BuilderPage />;
}
