"use client";

import { categoryConfig, type Category, type GlossaryTerm } from "@/lib/glossary-data";
import { GlossaryCard } from "@/components/glossary-card";
import { cn } from "@/lib/utils";

interface GlossarySectionProps {
  category: Category;
  terms: GlossaryTerm[];
}

export function GlossarySection({ category, terms }: GlossarySectionProps) {
  const config = categoryConfig[category];

  if (terms.length === 0) return null;

  return (
    <section className="space-y-4">
      <div className="flex items-center gap-3">
        <div className={cn("size-2 rounded-full", config.dotColor)} />
        <h2 className="text-xl font-semibold tracking-tight text-foreground">
          {config.labelEs}
          <span className="ml-2 text-sm font-normal text-muted-foreground">
            / {config.label}
          </span>
        </h2>
        <span className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">
          {terms.length}
        </span>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {terms.map((term) => (
          <GlossaryCard key={term.term} term={term} />
        ))}
      </div>
    </section>
  );
}
