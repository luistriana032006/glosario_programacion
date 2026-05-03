"use client";

import { categoryConfig, type GlossaryTerm } from "@/lib/glossary-data";
import { cn } from "@/lib/utils";

interface GlossaryCardProps {
  term: GlossaryTerm;
}

export function GlossaryCard({ term }: GlossaryCardProps) {
  const config = categoryConfig[term.category];

  return (
    <div className="group relative rounded-xl border border-border/50 bg-card/50 p-5 backdrop-blur-sm transition-all duration-300 hover:border-border hover:bg-card/80 hover:shadow-lg hover:shadow-black/20">
      <div className="mb-3 flex items-start justify-between gap-3">
        <h3 className="font-mono text-lg font-semibold tracking-tight text-foreground">
          {term.term}
        </h3>
        <span
          className={cn(
            "shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-medium",
            config.bgColor,
            config.color
          )}
        >
          {config.label}
        </span>
      </div>
      <p className="text-sm leading-relaxed text-muted-foreground">
        {term.definition}
      </p>
    </div>
  );
}
