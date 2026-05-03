import { ArrowRight, Sparkles } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-sky-500/10">
      <div className="pointer-events-none absolute inset-0 bg-tech-grid" aria-hidden />
      <div className="pointer-events-none absolute inset-0 bg-hero-radial" aria-hidden />
      <div className="pointer-events-none absolute -right-32 top-20 h-96 w-96 rounded-full bg-sky-500/15 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-blue-600/10 blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/20 bg-sky-500/10 px-3 py-1 text-xs text-sky-100/90">
          <Sparkles className="h-3.5 w-3.5 text-accent" aria-hidden />
          PME, cabinets &amp; entreprises de services
        </div>

        <p className="mt-8 max-w-3xl font-display text-2xl font-medium leading-snug tracking-tight text-foreground/95 sm:text-3xl sm:leading-tight lg:text-[2rem] lg:leading-[1.2]">
          Vos équipes{" "}
          <span className="text-sky-200/95">perdent des heures</span> à gérer des
          emails, WhatsApp et demandes clients — pendant que l’essentiel attend.
        </p>

        <h1 className="mt-6 max-w-4xl font-display text-4xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
          Automatisez votre{" "}
          <span className="text-gradient">administratif</span>
          <br className="hidden sm:block" />{" "}
          <span className="text-foreground">grâce à l’IA</span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
          Tri intelligent, réponses assistées, relances : vous reprenez le
          contrôle sans ajouter une âme en réception.
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
          <ButtonLink href="/contact" className="px-8 py-3.5 text-base">
            Commencer l’audit gratuit
            <ArrowRight className="h-4 w-4" aria-hidden />
          </ButtonLink>
          <ButtonLink href="/services" variant="secondary" className="px-8 py-3.5 text-base">
            Découvrir les services
          </ButtonLink>
        </div>
        <dl className="mt-16 grid gap-6 sm:grid-cols-3">
          {[
            { k: "Moins de charge mentale", v: "Flux triés" },
            { k: "Réponses", v: "Plus rapides" },
            { k: "Votre équipe", v: "Sur le métier" },
          ].map((row) => (
            <div
              key={row.k}
              className="rounded-2xl border border-sky-500/15 bg-sky-950/30 p-4"
            >
              <dt className="text-xs uppercase tracking-wider text-muted">
                {row.k}
              </dt>
              <dd className="mt-1 font-display text-2xl text-foreground">
                {row.v}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
