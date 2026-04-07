import { cn } from "@/lib/utils";

export function ChatDockLogo({
  className,
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-[linear-gradient(145deg,#5e3fff,#9a7dff)] text-white shadow-[0_14px_34px_rgba(109,74,255,0.35)]">
        <svg
          aria-hidden="true"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
        >
          <path
            d="M6.5 7.25h11a2.25 2.25 0 0 1 2.25 2.25v5.25A2.25 2.25 0 0 1 17.5 17H12l-3.5 2.5V17h-2A2.25 2.25 0 0 1 4.25 14.75V9.5A2.25 2.25 0 0 1 6.5 7.25Z"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.6"
          />
          <path
            d="M8.75 10.5h6.5M8.75 13.25h4.5"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="1.6"
          />
        </svg>
      </div>
      {!compact ? (
        <div className="flex flex-col">
          <span className="font-display text-lg font-bold tracking-tight">
            ChatDock
          </span>
          <span className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
            Builder + Widget
          </span>
        </div>
      ) : null}
    </div>
  );
}
