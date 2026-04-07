"use client";

import type { ReactNode } from "react";
import { ChatDockProvider } from "@/lib/store";
import { ThemeProvider } from "@/components/providers/theme-provider";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      disableTransitionOnChange
      enableSystem
      storageKey="chatdock-theme"
    >
      <ChatDockProvider>{children}</ChatDockProvider>
    </ThemeProvider>
  );
}
