import { Building2 } from "lucide-react";
import { targetSectors } from "@/lib/site";

export function TargetSectors() {
  return (
    <section className="border-b border-sky-500/10 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent">
              <Building2 className="h-3.5 w-3.5" aria-hidden />
              Secteurs accompagnés
            </p>
            <h2 className="mt-2 font-display text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
              Une même exigence : fluidifier l’accueil et le traitement des demandes
            </h2>
            <p className="mt-3 max-w-2xl text-muted">
              Emails, messageries et formulaires : nous adaptons les automatisations
              à votre vocabulaire métier et à vos obligations (confidentialité,
              délais, multi-sites).
            </p>
          </div>
        </div>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {targetSectors.map((label) => (
            <li
              key={label}
              className="rounded-2xl border border-sky-500/15 bg-sky-950/20 px-4 py-4 text-sm font-medium text-foreground transition hover:border-sky-400/35 hover:bg-sky-500/5"
            >
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
