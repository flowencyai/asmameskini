import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/services-data";
import { ButtonLink } from "@/components/ui/Button";

export function ServicesPreview() {
  const preview = services.slice(0, 4);
  return (
    <section className="border-b border-sky-500/10 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
              Services d’automatisation
            </h2>
            <p className="mt-3 max-w-xl text-muted">
              Du tri des emails aux réponses sur WhatsApp : des briques
              modulaires branchées sur vos systèmes actuels et vos process métiers.
            </p>
          </div>
          <ButtonLink href="/services" variant="secondary">
            Tous les services
            <ArrowUpRight className="h-4 w-4" />
          </ButtonLink>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2">
          {preview.map((s) => {
            const Icon = s.icon;
            return (
              <li key={s.slug}>
                <Link
                  href={`/services#${s.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-sky-500/15 bg-sky-950/25 p-5 transition hover:border-sky-400/40 hover:bg-sky-500/5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/10 text-sky-300">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-muted opacity-0 transition group-hover:opacity-100" />
                  </div>
                  <h3 className="mt-4 font-display text-lg text-foreground">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted">{s.short}</p>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
