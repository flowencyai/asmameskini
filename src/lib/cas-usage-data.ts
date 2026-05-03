export type CasUsage = {
  id: string;
  title: string;
  sector: string;
  challenge: string;
  solution: string;
  results: string[];
};

export const casUsages: CasUsage[] = [
  {
    id: "1",
    title: "Réseau de centres esthétiques (multi-sites)",
    sector: "Centres esthétiques",
    challenge:
      "Pic de messages le week-end et devis non suivis entre équipes d’accueil.",
    solution:
      "Assistant WhatsApp IA + relances devis + tri email vers les bons sites + tableau de bord groupe.",
    results: [
      "Temps de première réponse divisé par 4",
      "+22 % de devis convertis",
      "Pilotage consolidé pour la direction",
    ],
  },
  {
    id: "2",
    title: "Cabinet médical pluridisciplinaire",
    sector: "Cabinets médicaux",
    challenge:
      "Emails mélangés (demandes patients, labos, partenaires) et risque de retard sur les messages sensibles.",
    solution:
      "Tri intelligent des emails, alertes sur les urgences et messages à risque, rappels internes SLA.",
    results: [
      "Priorisation claire des flux entrants",
      "Moins de stress pour le secrétariat",
      "Traçabilité pour les revues qualité",
    ],
  },
  {
    id: "3",
    title: "Cabinet comptable (TPE / associations)",
    sector: "Cabinets comptables",
    challenge:
      "Boîtes mail saturées en période fiscale, demandes clients et pièces qui se perdent dans le fil.",
    solution:
      "Étiquetage automatique (obligations, relances clients, fournisseurs), réponses types assistées par IA, rappels sur dossiers non clos.",
    results: [
      "Classement homogène entre collaborateurs",
      "Moins d’allers-retours email",
      "Visibilité sur les dossiers en retard",
    ],
  },
  {
    id: "4",
    title: "École privée — service familles",
    sector: "Écoles privées",
    challenge:
      "Questions récurrentes (inscriptions, cantine, sorties) et délais de réponse parents trop longs.",
    solution:
      "FAQ et réponses automatiques sur messagerie / email, routage des demandes spécifiques vers les bons services.",
    results: [
      "Réduction du volume traité manuellement",
      "Parents informés plus vite",
      "Équipe administrative libérée sur les cas complexes",
    ],
  },
  {
    id: "5",
    title: "PME B2B — entreprise de services",
    sector: "PME",
    challenge:
      "Devis et demandes entrantes traitées « quand on peut », sans vision commune du pipeline.",
    solution:
      "Tri des leads entrants, relances automatiques, rappels internes sur les opportunités ouvertes.",
    results: [
      "Pipeline plus lisible pour le commercial",
      "Moins d’opportunités oubliées",
      "Process réplicable à l’échelle",
    ],
  },
  {
    id: "6",
    title: "Structure administrative — accueil du public",
    sector: "Services administratifs",
    challenge:
      "Canaux multiples (formulaire, email, téléphone documenté) et attentes de délais de réponse courts.",
    solution:
      "Workflow de qualification des demandes, réponses automatiques d’accusé-réception avec délai indicatif, priorisation des dossiers urgents.",
    results: [
      "Meilleure lisibilité du stock de demandes",
      "Réponses plus homogènes pour les usagers",
      "Reporting pour la hiérarchie",
    ],
  },
];
