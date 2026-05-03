import type { Metadata } from "next";
import Link from "next/link";
import { legalMentions, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Mentions légales",
  description:
    "Informations sur l’éditeur du site Flowency AI, l’hébergeur et le responsable de publication.",
  robots: { index: true, follow: true },
};

export default function MentionsLegalesPage() {
  return (
    <div className="border-b border-sky-500/10">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">
          Informations réglementaires
        </p>
        <h1 className="mt-2 font-display text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
          Mentions légales
        </h1>

        <div className="mt-10 space-y-10 text-sm leading-relaxed text-foreground/90">
          <section>
            <h2 className="font-display text-lg text-foreground">
              Éditeur du site — nom de l’entreprise
            </h2>
            <p className="mt-3 text-muted">
              <strong className="text-foreground">
                {legalMentions.raisonSociale}
              </strong>
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg text-foreground">
              Statut juridique
            </h2>
            <p className="mt-3 whitespace-pre-line text-muted">
              {legalMentions.statutJuridique}
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg text-foreground">E-mail</h2>
            <p className="mt-3 text-muted">
              Pour contacter l’entreprise :{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-accent hover:underline"
              >
                {siteConfig.email}
              </a>
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg text-foreground">
              Hébergeur du site
            </h2>
            <p className="mt-3 text-muted">
              <strong className="text-foreground">
                {legalMentions.hebergeur.nom}
              </strong>
            </p>
            <p className="mt-2 text-muted">{legalMentions.hebergeur.adresse}</p>
            <p className="mt-2 text-muted">
              Site web :{" "}
              <a
                href={legalMentions.hebergeur.siteWeb}
                className="text-accent hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                {legalMentions.hebergeur.siteWeb}
              </a>
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg text-foreground">
              Responsable de la publication
            </h2>
            <p className="mt-3 whitespace-pre-line text-muted">
              {legalMentions.responsablePublication}
            </p>
          </section>

        </div>

        <p className="mt-12 flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted">
          <Link href="/politique-confidentialite" className="text-accent hover:underline">
            Politique de confidentialité
          </Link>
          <span className="text-sky-500/30">·</span>
          <Link href="/" className="text-accent hover:underline">
            ← Accueil
          </Link>
        </p>
      </div>
    </div>
  );
}
