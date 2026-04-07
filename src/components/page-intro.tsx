import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function PageIntro({
  actions,
  badge,
  className,
  description,
  title,
}: {
  actions?: ReactNode;
  badge?: ReactNode;
  className?: string;
  description: string;
  title: string;
}) {
  return (
    <section className={cn("mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between", className)}>
      <div className="max-w-3xl">
        {badge ? <div className="mb-4">{badge}</div> : null}
        <h1 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
          {description}
        </p>
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-3">{actions}</div> : null}
    </section>
  );
}
