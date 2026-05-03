import type { Metadata } from "next";
import { CtaSection } from "@/components/home/CtaSection";
import { services } from "@/lib/services-data";
import { siteConfig } from "@/lib/site";
import { ButtonLink } from "@/components/ui/Button";
import { Check } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Services d’automatisation IA",
  description:
    "Automatisation des emails, réponses messages, tri des demandes clients, relances, avis Google et dashboard pour PME, cabinets et services.",
  openGraph: {
    title: "Services — Automatisation IA",
    description:
      "Emails, messageries et relances : briques modulaires pour votre structure.",
  },
};

export default function ServicesPage() {
  return (
    <>
      <div className="border-b border-sky-500/10">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">
            Offre
          </p>
          <h1 className="mt-2 max-w-3xl font-display text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
            Une suite de services pour vos emails, messages et demandes clients
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">
            {siteConfig.name} accompagne les PME, cabinets et entreprises de
            services : nous connectons ces briques à vos outils existants,
            formons vos équipes et mesurons l’impact sur les délais et la
            satisfaction.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/contact">Demander un audit gratuit</ButtonLink>
            <ButtonLink href="/cas-d-usage" variant="secondary">
              Voir des cas concrets
            </ButtonLink>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <ol className="space-y-20">
          {services.map((s, index) => {
            const Icon = s.icon;
            return (
              <li
                key={s.slug}
                id={s.slug}
                className="scroll-mt-28 border-b border-sky-500/10 pb-20 last:border-0 last:pb-0"
              >
                <div className="flex flex-col gap-6 lg:flex-row lg:gap-12">
                  <div className="flex shrink-0 items-start gap-4 lg:w-56">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/15 text-accent">
                      <Icon className="h-7 w-7" aria-hidden />
                    </span>
                    <div className="lg:hidden">
                      <span className="text-xs text-muted">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h2 className="font-display text-2xl text-foreground">
                        {s.title}
                      </h2>
                    </div>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="hidden lg:block">
                      <span className="text-xs text-muted">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h2 className="font-display text-2xl text-foreground">
                        {s.title}
                      </h2>
                    </div>
                    <p className="mt-3 text-lg text-muted">{s.short}</p>
                    <p className="mt-4 text-foreground/90 leading-relaxed">
                      {s.description}
                    </p>
                    <ul className="mt-6 space-y-3">
                      {s.bullets.map((b) => (
                        <li key={b} className="flex gap-3 text-sm text-muted">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                            aria-hidden
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-8">
                      <Link
                        href="/contact"
                        className="text-sm font-medium text-accent hover:underline"
                      >
                        Inclure dans mon audit →
                      </Link>
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <CtaSection title="Par où commencer ?" subtitle="L’audit gratuit permet de prioriser 2 à 3 automatisations à fort impact dans les 30 premiers jours." />
    </>
  );
}
