"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function CodeBlock({
  code,
  language,
}: {
  code: string;
  language?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  }

  return (
    <div className="surface-strong overflow-hidden rounded-[28px]">
      <div className="flex items-center justify-between border-b border-border px-4 py-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">
        <span>{language ?? "snippet"}</span>
        <Button className="h-8 rounded-full px-3 text-xs" onClick={handleCopy} variant="ghost">
          {copied ? <Check /> : <Copy />}
          {copied ? "Copied" : "Copy"}
        </Button>
      </div>
      <pre className="overflow-x-auto px-4 py-4 text-sm leading-7 text-foreground">
        <code>{code}</code>
      </pre>
    </div>
  );
}
