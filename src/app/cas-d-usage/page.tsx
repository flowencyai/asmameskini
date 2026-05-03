import type { Metadata } from "next";
import { CtaSection } from "@/components/home/CtaSection";
import { casUsages } from "@/lib/cas-usage-data";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Cas d’usage",
  description:
    "Exemples pour centres esthétiques, cabinets médicaux ou comptables, écoles privées, PME et services administratifs : emails, messages et demandes clients mieux pilotés.",
  openGraph: {
    title: "Cas d’usage",
    description:
      "Automatisation IA adaptée à votre secteur : réactivité, conversion et qualité de traitement.",
  },
};

export default function CasUsagePage() {
  return (
    <>
      <div className="border-b border-sky-500/10">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">
            Références types
          </p>
          <h1 className="mt-2 max-w-3xl font-display text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
            Cas d’usage — PME, cabinets &amp; services
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">
            Un extrait de situations types : la mise en œuvre reste toujours
            adaptée à vos outils, votre secteur et vos règles internes.
          </p>
          <ButtonLink href="/contact" className="mt-8">
            Discuter de votre situation
          </ButtonLink>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="space-y-12">
          {casUsages.map((c) => (
            <article
              key={c.id}
              className="rounded-2xl border border-sky-500/15 bg-sky-950/25 p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-foreground">
                  {c.sector}
                </span>
              </div>
              <h2 className="mt-4 font-display text-2xl text-foreground">
                {c.title}
              </h2>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Enjeu
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/90">
                    {c.challenge}
                  </p>
                </div>
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-accent">
                    Réponse apportée
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/90">
                    {c.solution}
                  </p>
                </div>
              </div>
              <div className="mt-6 border-t border-sky-500/15 pt-6">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Indicateurs suivis
                </h3>
                <ul className="mt-3 grid gap-2 sm:grid-cols-3">
                  {c.results.map((r) => (
                    <li
                      key={r}
                      className="rounded-lg bg-background-muted/80 px-3 py-2 text-sm text-foreground/90"
                    >
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>

      <CtaSection />
    </>
  );
}
