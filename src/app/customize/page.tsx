import { CustomizePage } from "@/components/pages/customize-page";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata(
  "Customize",
  "Widget customization controls for color, copy, avatar style, and live preview behavior.",
);

export default function Page() {
  return <CustomizePage />;
}
