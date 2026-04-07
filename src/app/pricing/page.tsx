import { PricingPage } from "@/components/pages/pricing-page";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata(
  "Pricing",
  "Free, Pro, and Enterprise pricing for ChatDock's rule-based and AI-powered chatbot builder.",
);

export default function Page() {
  return <PricingPage />;
}
