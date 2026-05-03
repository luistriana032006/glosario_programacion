"use client";

import { categoryConfig, type Category } from "@/lib/glossary-data";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface CategoryFilterProps {
  activeCategory: Category | null;
  onCategoryChange: (category: Category | null) => void;
}

export function CategoryFilter({
  activeCategory,
  onCategoryChange,
}: CategoryFilterProps) {
  const categories = Object.entries(categoryConfig) as [
    Category,
    (typeof categoryConfig)[Category]
  ][];

  return (
    <div className="flex flex-wrap gap-2">
      <Button
        variant="outline"
        size="sm"
        onClick={() => onCategoryChange(null)}
        className={cn(
          "rounded-full border-border/50 bg-card/50 transition-all",
          activeCategory === null &&
            "border-foreground/30 bg-foreground/10 text-foreground"
        )}
      >
        Todos
      </Button>
      {categories.map(([key, config]) => (
        <Button
          key={key}
          variant="outline"
          size="sm"
          onClick={() => onCategoryChange(key)}
          className={cn(
            "rounded-full border-border/50 bg-card/50 transition-all",
            activeCategory === key && cn("border", config.bgColor, config.color)
          )}
        >
          {config.labelEs}
        </Button>
      ))}
    </div>
  );
}
