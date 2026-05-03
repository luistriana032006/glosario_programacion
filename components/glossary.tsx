"use client";

import { useState, useMemo } from "react";
import {
  glossaryTerms,
  categoryConfig,
  type Category,
} from "@/lib/glossary-data";
import { SearchBar } from "@/components/search-bar";
import { CategoryFilter } from "@/components/category-filter";
import { GlossarySection } from "@/components/glossary-section";
import { Code2, BookOpen, Linkedin } from "lucide-react";

export function Glossary() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category | null>(null);

  const filteredTerms = useMemo(() => {
    return glossaryTerms.filter((term) => {
      const matchesSearch =
        searchQuery === "" ||
        term.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
        term.definition.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        activeCategory === null || term.category === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  const termsByCategory = useMemo(() => {
    const categories = Object.keys(categoryConfig) as Category[];
    return categories.map((category) => ({
      category,
      terms: filteredTerms.filter((term) => term.category === category),
    }));
  }, [filteredTerms]);

  const totalResults = filteredTerms.length;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/30 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-purple-600">
              <Code2 className="size-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Glosario de Programación
              </h1>
              <p className="text-sm text-muted-foreground">
                Programming Glossary for Beginners
              </p>
            </div>
          </div>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            {glossaryTerms.length} términos esenciales para desarrolladores principiantes. Cada
            término incluye su nombre en inglés y definición en español.
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <CategoryFilter
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
            />
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <BookOpen className="size-4" />
              <span>
                {totalResults} {totalResults === 1 ? "término" : "términos"}
              </span>
            </div>
          </div>
        </div>

        {/* Results */}
        {totalResults === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="mb-4 flex size-16 items-center justify-center rounded-full bg-muted">
              <BookOpen className="size-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold text-foreground">
              No se encontraron resultados
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Intenta con otra búsqueda o categoría
            </p>
          </div>
        ) : (
          <div className="space-y-10">
            {termsByCategory.map(
              ({ category, terms }) =>
                terms.length > 0 && (
                  <GlossarySection
                    key={category}
                    category={category}
                    terms={terms}
                  />
                )
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 bg-card/30">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 flex flex-col items-center gap-2">
          <p className="text-sm text-muted-foreground">
            Recurso gratuito para la comunidad · Hecho por{" "}
            <a
              href="https://linkedin.com/in/luis-miguel-triana-rueda-2917202a2"
              target="_blank"
              rel="noopener noreferrer author"
              className="inline-flex items-center gap-1.5 text-foreground font-medium hover:text-blue-400 transition-colors"
            >
              <Linkedin className="size-3.5" />
              Luis Triana
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
