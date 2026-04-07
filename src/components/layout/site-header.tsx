"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { ChatDockLogo } from "@/components/chatdock-logo";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/bots", label: "Bots" },
  { href: "/builder", label: "Builder" },
  { href: "/customize", label: "Customize" },
  { href: "/embed", label: "Embed" },
  { href: "/docs", label: "Docs" },
  { href: "/pricing", label: "Pricing" },
  { href: "/settings", label: "Settings" },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-background/70 px-4 py-4 backdrop-blur-xl sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" aria-label="ChatDock home">
            <ChatDockLogo />
          </Link>
          <div className="flex items-center gap-3 lg:hidden">
            <ThemeToggle />
            <Button asChild size="sm">
              <Link href="/builder">Open builder</Link>
            </Button>
          </div>
        </div>
        <div className="hide-scrollbar overflow-x-auto">
          <nav className="flex min-w-max items-center gap-2 rounded-full border border-border bg-card p-1.5">
            {navItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === item.href
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition",
                    isActive && "text-primary-foreground",
                  )}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-primary"
                      transition={{ duration: 0.2, ease: "easeOut" }}
                    />
                  ) : null}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <Button asChild variant="outline">
            <Link href="/pricing">See plans</Link>
          </Button>
          <Button asChild>
            <Link href="/builder">Open builder</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
