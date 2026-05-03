import { Calendar } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

type CtaSectionProps = {
  title?: string;
  subtitle?: string;
};

export function CtaSection({
  title = "Prêt à automatiser vos emails et messages entrants ?",
  subtitle =
    "Un audit gratuit de 30 minutes : cartographie des flux (emails, messageries, formulaires), identification des goulots d’étranglement, et plan d’actions priorisé.",
}: CtaSectionProps) {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-sky-400/25 bg-gradient-to-br from-sky-500/15 via-background-muted to-background p-8 sm:p-12">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-sky-400/20 blur-3xl" />
          <div className="relative max-w-2xl">
            <h2 className="font-display text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
              {title}
            </h2>
            <p className="mt-4 text-muted">{subtitle}</p>
            <div className="mt-8">
              <ButtonLink href="/contact" className="px-8 py-3.5 text-base">
                <Calendar className="h-4 w-4" aria-hidden />
                Commencer l’audit gratuit
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
