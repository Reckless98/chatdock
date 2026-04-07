import type { Metadata } from "next";

const siteName = "ChatDock";
const siteDescription =
  "Self-hosted chatbot builder for teams that want fast flows, clean embeds, and a clear path to real AI backends.";

export const rootMetadata: Metadata = {
  applicationName: siteName,
  description: siteDescription,
  icons: {
    icon: "/icon.svg",
  },
  metadataBase: new URL("https://chatdock.local"),
  openGraph: {
    description: siteDescription,
    siteName,
    title: siteName,
    type: "website",
  },
  title: {
    default: `${siteName} | Self-hosted chatbot builder`,
    template: `%s | ${siteName}`,
  },
  twitter: {
    card: "summary_large_image",
    description: siteDescription,
    title: siteName,
  },
};

export function createMetadata(title: string, description: string): Metadata {
  return {
    description,
    title,
  };
}
