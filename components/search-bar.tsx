"use client";

import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="relative">
      <Search className="pointer-events-none absolute left-4 top-1/2 z-10 size-5 -translate-y-1/2 text-muted-foreground" />
      <Input
        type="text"
        placeholder="Buscar término... / Search term..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-12 rounded-xl border-border/50 bg-card/50 pl-12 pr-12 text-base backdrop-blur-sm transition-all placeholder:text-muted-foreground/60 focus:border-border focus:bg-card/80"
      />
      {value && (
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-2 top-1/2 size-8 -translate-y-1/2"
          onClick={() => onChange("")}
        >
          <X className="size-4" />
          <span className="sr-only">Limpiar búsqueda</span>
        </Button>
      )}
    </div>
  );
}
