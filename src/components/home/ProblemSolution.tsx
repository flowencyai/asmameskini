import { Check, Lightbulb, Target, TrendingUp } from "lucide-react";

const benefits = [
  {
    title: "Gain de temps",
    text: "Moins de ressaisie et de classement manuel : les emails et messages sont pré-triés et les réponses récurrentes générées ou suggérées.",
    icon: TrendingUp,
  },
  {
    title: "Meilleure réactivité",
    text: "Les demandes urgentes ressortent en premier ; les canaux sont pilotés même hors horaires de bureau.",
    icon: Target,
  },
  {
    title: "Plus de dossiers conclus",
    text: "Relances sur devis et rendez-vous, suivi des demandes web : moins d’abandons dans le tunnel commercial.",
    icon: Check,
  },
  {
    title: "Image professionnelle",
    text: "Réponses cohérentes avec votre ton, traçabilité des échanges et sollicitation d’avis au bon moment.",
    icon: Lightbulb,
  },
];

export function ProblemSolution() {
  return (
    <section className="border-b border-sky-500/10 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
          Le problème, notre solution, vos bénéfices
        </h2>
        <p className="mt-3 max-w-2xl text-muted">
          Les PME et cabinets reçoivent un flux croissant d’emails et de messages.
          Sans traitement structuré, les délais s’allongent et les opportunités
          se perdent.
        </p>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          <article className="rounded-2xl border border-sky-500/25 bg-sky-500/5 p-6">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-sky-300/95">
              Le problème
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-foreground/90">
              Boîtes mail saturées, messages instantanés consultés « entre deux
              tâches », demandes clients qui se mélangent (commercial,
              administratif, réclamation), relances devis ou dossiers oubliées.
              Résultat : délais, tensions internes et expérience client inégale.
            </p>
          </article>
          <article className="rounded-2xl border border-accent/30 bg-accent/5 p-6">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-accent">
              La solution
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-foreground/90">
              Nous mettons en place des flux intelligents :{" "}
              <strong className="font-medium text-foreground">tri et étiquetage des emails</strong>,{" "}
              <strong className="font-medium text-foreground">réponses automatiques ou assistées</strong> selon le type
              de demande, routage vers la bonne personne, relances et rappels
              internes, tableau de bord pour suivre les volumes et les délais.
            </p>
          </article>
          <article className="rounded-2xl border border-sky-500/15 bg-sky-950/20 p-6">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">
              Bénéfices
            </h3>
            <ul className="mt-4 space-y-4">
              {benefits.map((b) => (
                <li key={b.title} className="flex gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-500/10">
                    <b.icon className="h-4 w-4 text-accent" aria-hidden />
                  </span>
                  <div>
                    <p className="font-medium text-foreground">{b.title}</p>
                    <p className="text-sm text-muted">{b.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
