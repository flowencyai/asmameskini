import type { Metadata } from "next";
import Link from "next/link";
import { legalMentions, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description:
    "Données collectées via le site Flowency AI, finalités, durées de conservation et exercice de vos droits (RGPD).",
  robots: { index: true, follow: true },
};

export default function PolitiqueConfidentialitePage() {
  return (
    <div className="border-b border-sky-500/10">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">
          Données personnelles
        </p>
        <h1 className="mt-2 font-display text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
          Politique de confidentialité
        </h1>
        <p className="mt-4 text-sm text-muted">
          Dernière mise à jour : {new Date().toLocaleDateString("fr-FR", { year: "numeric", month: "long", day: "numeric" })}.
        </p>

        <div className="mt-10 space-y-10 text-sm leading-relaxed text-foreground/90">
          <section>
            <h2 className="font-display text-lg text-foreground">
              1. Qui traite vos données ?
            </h2>
            <p className="mt-3 text-muted">
              Le site <strong className="text-foreground">{siteConfig.name}</strong> est édité
              par <strong className="text-foreground">{legalMentions.raisonSociale}</strong> (ci-après
              « nous »). Pour toute question sur ce traitement, vous pouvez nous
              contacter aux coordonnées indiquées en fin de page.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg text-foreground">
              2. Quelles données récupérons-nous ?
            </h2>
            <p className="mt-3 text-muted">
              Lorsque vous remplissez le formulaire{" "}
              <strong className="text-foreground">« Demander un audit gratuit »</strong> sur
              la page{" "}
              <Link href="/contact" className="text-accent hover:underline">
                Contact
              </Link>
              , nous collectons les informations que vous saisissez volontairement
              :
            </p>
            <ul className="mt-4 list-inside list-disc space-y-2 text-muted">
              <li>
                <strong className="text-foreground">Nom / prénom</strong> (champ
                obligatoire) — pour vous identifier et vous recontacter ;
              </li>
              <li>
                <strong className="text-foreground">Adresse e-mail</strong> (champ
                obligatoire) — pour vous répondre et assurer l’échange sur votre
                demande ;
              </li>
              <li>
                <strong className="text-foreground">Numéro de téléphone</strong> (champ
                facultatif) — si vous le renseignez, pour vous joindre plus
                rapidement concernant votre demande d’audit ;
              </li>
              <li>
                <strong className="text-foreground">Établissement / entreprise</strong> (champ
                facultatif) — pour contextualiser votre activité ;
              </li>
              <li>
                <strong className="text-foreground">Message</strong> (champ obligatoire) — le
                contenu de votre demande (contexte, besoins, outils, etc.).
              </li>
            </ul>
            <p className="mt-4 text-muted">
              Nous ne vous demandons pas d’autres catégories de données via ce
              formulaire. La consultation des pages ne nécessite pas de compte
              ; en revanche, la mesure d’audience (voir point 3) peut s’appuyer
              sur des traceurs techniques.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg text-foreground">
              3. Mesure d’audience — Google Analytics 4
            </h2>
            <p className="mt-3 text-muted">
              Nous utilisons <strong className="text-foreground">Google Analytics 4</strong> (fourni par
              Google Ireland Ltd. / Google LLC) afin de comprendre l’utilisation
              du site :{" "}
              <strong className="text-foreground">
                pages vues, parcours, origine du trafic, durée approximative des
                visites, type d’appareil
              </strong>{" "}
              (statistiques agrégées). Ces données sont traitées pour{" "}
              <strong className="text-foreground">
                l’amélioration du site et de l’expérience utilisateur
              </strong>
              , sur la base de votre consentement lorsque la réglementation l’exige,
              ou du mesurage strictement nécessaire selon le paramétrage retenu et
              votre région.
            </p>
            <p className="mt-3 text-muted">
              Google peut transférer ou traiter certaines données hors Union
              européenne ; les garanties applicables sont décrites dans la{" "}
              <a
                href="https://policies.google.com/privacy?hl=fr"
                className="text-accent hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                politique de confidentialité de Google
              </a>
              . Vous pouvez limiter la collecte via les paramètres de votre
              navigateur (cookies), les extensions de désactivation ou les options
              proposées par Google pour les annonces et la mesure.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg text-foreground">
              4. Pourquoi utilisons-nous ces données ?
            </h2>
            <p className="mt-3 text-muted">
              Les données transmises via le formulaire d’audit gratuit sont
              utilisées pour :{" "}
              <strong className="text-foreground">
                traiter votre demande, vous recontacter, planifier un échange
                (audit) et, le cas échéant, préparer une proposition commerciale
                en lien avec votre sollicitation
              </strong>
              . Nous ne les utilisons pas pour vous envoyer des communications
              marketing génériques sans un consentement distinct, si la loi
              l’exige.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg text-foreground">
              5. Combien de temps les conservons-nous ?
            </h2>
            <p className="mt-3 text-muted">
              Vos messages et coordonnées liés à une demande de contact / audit
              sont conservés{" "}
              <strong className="text-foreground">
                le temps nécessaire au traitement de votre demande et au suivi
                commercial lié à celle-ci
              </strong>
              , dans la limite d’une durée compatible avec nos obligations légales
              et la prescription en vigueur. À titre indicatif, un délai courant
              est de <strong className="text-foreground">3 ans</strong> à compter du
              dernier contact actif de votre part, sauf obligation légale de
              conservation plus longue ou plus courte. Nous pourrons ajuster cette
              durée et la documenter en interne ; en cas d’évolution, cette page
              pourra être mise à jour.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg text-foreground">
              6. Destinataires
            </h2>
            <p className="mt-3 text-muted">
              Les informations saisies dans le formulaire sont destinées à{" "}
              <strong className="text-foreground">
                {siteConfig.name} et les personnes habilitées au sein de
                l’entreprise
              </strong>{" "}
              (par exemple pour répondre à votre demande). Pour la mesure
              d’audience, <strong className="text-foreground">Google</strong> traite
              des données statistiques dans les conditions décrites au point 3. Les
              autres prestataires techniques (hébergement, messagerie, CRM, etc.)
              peuvent avoir accès aux données uniquement dans le cadre strict de
              leurs missions et des contrats en vigueur (sous-traitance).
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg text-foreground">
              7. Vos droits (RGPD)
            </h2>
            <p className="mt-3 text-muted">
              Conformément au règlement (UE) 2016/679, vous disposez notamment
              d’un droit d’accès, de rectification, d’effacement, de limitation du
              traitement, d’opposition (dans les cas prévus par la loi) et de
              portabilité lorsque cela s’applique. Vous pouvez aussi introduire une
              réclamation auprès de l’autorité de protection des données (en France :
              la CNIL,{" "}
              <a
                href="https://www.cnil.fr"
                className="text-accent hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                www.cnil.fr
              </a>
              ).
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg text-foreground">
              8. Comment contacter l’entreprise ?
            </h2>
            <p className="mt-3 text-muted">
              Pour toute question relative à cette politique ou pour exercer vos
              droits :
            </p>
            <ul className="mt-4 space-y-2 text-muted">
              <li>
                <strong className="text-foreground">E-mail :</strong>{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-accent hover:underline"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <strong className="text-foreground">Téléphone :</strong>{" "}
                <a
                  href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                  className="text-accent hover:underline"
                >
                  {siteConfig.phone}
                </a>
              </li>
            </ul>
            <p className="mt-4 rounded-xl border border-sky-500/15 bg-sky-950/25 p-4 text-xs text-muted">
              Ce texte vise à vous informer de manière transparente. Il ne
              remplace pas une analyse juridique personnalisée. Pour toute
              adaptation à votre situation (statut juridique exact, pays,
              sous-traitants listés, registre des traitements), rapprochez-vous
              d’un professionnel du droit ou d’un DPO.
            </p>
          </section>
        </div>

        <p className="mt-12 text-sm text-muted">
          <Link href="/" className="text-accent hover:underline">
            ← Retour à l’accueil
          </Link>
        </p>
      </div>
    </div>
  );
}
