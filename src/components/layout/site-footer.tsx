import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-white/10 px-4 py-8 text-sm text-muted-foreground sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-medium text-foreground">
            Built for teams that want the widget, not the bloat.
          </p>
          <p>Flows, embeds, and AI handoffs without renting your product back from somebody else.</p>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/docs" className="transition hover:text-foreground">
            Docs
          </Link>
          <Link href="/embed" className="transition hover:text-foreground">
            Embed
          </Link>
          <Link href="/settings" className="transition hover:text-foreground">
            Settings
          </Link>
        </div>
      </div>
    </footer>
  );
}
