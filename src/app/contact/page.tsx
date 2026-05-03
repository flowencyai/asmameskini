import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & audit gratuit",
  description:
    "Demandez un audit gratuit sur vos flux emails, messages et demandes clients. Réponse sous 24 h ouvrées.",
  openGraph: {
    title: "Contact — Audit gratuit",
    description:
      "Planifiez un échange pour cartographier vos automatisations prioritaires.",
  },
};

export default function ContactPage() {
  return (
    <div className="border-b border-sky-500/10">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">
          Prise de contact
        </p>
        <h1 className="mt-2 font-display text-4xl font-medium tracking-tight text-foreground">
          Demander un audit gratuit
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">
          Décrivez votre activité et vos freins actuels : nous préparons un
          créneau de 30 minutes pour identifier les quick wins et un plan de
          déploiement réaliste.
        </p>
        <div className="mt-12 grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <ContactForm />
          </div>
          <aside className="lg:col-span-2">
            <div className="rounded-2xl border border-sky-500/15 bg-sky-950/25 p-6">
              <h2 className="font-display text-lg text-foreground">
                Coordonnées directes
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-muted">
                <li>
                  <span className="block text-foreground/80">E-mail</span>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-accent hover:underline"
                  >
                    {siteConfig.email}
                  </a>
                </li>
                <li>
                  <span className="block text-foreground/80">Téléphone</span>
                  <a
                    href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                    className="text-accent hover:underline"
                  >
                    {siteConfig.phone}
                  </a>
                </li>
              </ul>
              <p className="mt-6 text-sm text-muted">
                Horaires de rappel : lun–ven, 9h–18h (heure de Paris). Les
                demandes urgentes côté patient restent gérées par vos protocoles
                métiers — notre rôle est l’outillage et le pilotage.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
