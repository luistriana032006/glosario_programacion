import { Glossary } from "@/components/glossary";
import { glossaryTerms } from "@/lib/glossary-data";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "DefinedTermSet",
  name: "Glosario de Programación en Español",
  description:
    "59 términos esenciales de programación con definiciones en español para desarrolladores principiantes.",
  url: "https://luistriana.dev",
  inLanguage: "es",
  hasDefinedTerm: glossaryTerms.map((t) => ({
    "@type": "DefinedTerm",
    name: t.term,
    description: t.definition,
    inDefinedTermSet: "https://luistriana.dev",
  })),
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Glossary />
    </>
  );
}
