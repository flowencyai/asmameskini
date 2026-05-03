export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  content: string[];
};

export function toCategorySlug(category: string): string {
  return category
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const blogPosts: BlogPost[] = [
  {
    slug: "whatsapp-centre-esthetique-repondre-plus-vite",
    title: "WhatsApp en centre esthétique : comment répondre plus vite sans brûler l’équipe",
    excerpt:
      "Pourquoi l’instantanéité attendue sur WhatsApp change la donne, et comment structurer des réponses IA tout en gardant le contrôle humain.",
    date: "2026-04-18",
    readTime: "6 min",
    category: "Stratégie",
    content: [
      "Les patients comparent les centres sur la vitesse de réponse autant que sur les avis. Une boîte WhatsApp non suivie en soirée ou le week-end peut suffire à orienter la demande vers un concurrent.",
      "Un assistant IA ne remplace pas votre équipe : il qualifie (type de soin, urgence, préférences), propose des créneaux ou transfère vers la bonne personne. Les gains mesurables sont le temps de première réponse et le taux de transformation rendez-vous.",
      "Les bonnes pratiques : scripts validés par la direction, mentions légales adaptées, et seuils d’escalade pour les messages sensibles ou les réclamations.",
    ],
  },
  {
    slug: "relances-devis-automatiques-taux-conversion",
    title: "Relances de devis automatiques : ce qui fait vraiment monter le taux de conversion",
    excerpt:
      "Cadence, canal, ton : les trois leviers pour transformer les demandes « je réfléchis » en rendez-vous confirmés.",
    date: "2026-03-22",
    readTime: "5 min",
    category: "Conversion",
    content: [
      "Un devis envoyé sans relance se perd souvent dans la surcharge cognitive du patient. Une séquence courte (J+1, J+3) sur le canal préféré du patient réduit fortement l’abandon.",
      "L’automatisation permet d’arrêter les relances dès qu’une réponse humaine ou une prise de RDV est enregistrée, ce qui évite l’effet « spam ».",
      "Mesurez systématiquement : taux d’ouverture, réponses, et rendez-vous créés par vague de relance pour ajuster le message.",
    ],
  },
  {
    slug: "google-avis-apres-soin-protocole-simple",
    title: "Google Avis après un soin : un protocole simple pour plus d’avis authentiques",
    excerpt:
      "Quand envoyer le lien, quel message utiliser, et comment rester conforme sans solliciter de façon intrusive.",
    date: "2026-02-10",
    readTime: "4 min",
    category: "Réputation",
    content: [
      "La fenêtre idéale est souvent 24 à 48 h après le soin, lorsque l’expérience est encore fraîche mais que le patient a eu le temps de constater le résultat.",
      "Un envoi automatique déclenché depuis votre agenda évite les oublis et harmonise le discours entre praticiens.",
      "Privilégiez un ton de remerciement et une invitation à partager l’expérience — les avis détaillés renforcent aussi votre référencement local.",
    ],
  },
  {
    slug: "automatisation-emails-pme-gagner-temps",
    title: "Automatisation des emails en PME : comment gagner des heures chaque semaine",
    excerpt:
      "Une méthode simple pour trier, prioriser et accélérer les réponses clients sans recruter immédiatement.",
    date: "2026-04-30",
    readTime: "6 min",
    category: "Productivité",
    content: [
      "En PME, l’email devient vite un goulet d’étranglement : demandes clients, devis, relances, administratif. Sans règles de tri, les urgences se mélangent au reste et les délais s’allongent.",
      "Un premier niveau d’automatisation peut déjà faire une différence : classement par type de demande, extraction d’informations clés et propositions de réponses pour les cas récurrents.",
      "Le bon KPI de départ est le temps de première réponse. Quand il baisse durablement, la satisfaction client et la conversion progressent généralement en parallèle.",
    ],
  },
  {
    slug: "reponse-automatique-whatsapp-entreprise-services",
    title: "Réponse automatique WhatsApp pour entreprises de services : ce qui fonctionne vraiment",
    excerpt:
      "Comment répondre plus vite sur WhatsApp sans perdre le ton humain de votre marque.",
    date: "2026-04-25",
    readTime: "5 min",
    category: "WhatsApp",
    content: [
      "Les clients attendent une réponse quasi immédiate sur WhatsApp. Une réponse tardive donne l’impression d’une entreprise débordée, même quand la qualité de service est bonne.",
      "Le bon compromis est un assistant qui accuse réception, qualifie la demande et propose une suite claire, avec transfert humain dès que la situation sort du cadre.",
      "Pour éviter les erreurs, formalisez des règles d’escalade : message sensible, urgence, litige, ou demande avec impact financier.",
    ],
  },
  {
    slug: "cabinet-comptable-tri-demandes-clients",
    title: "Cabinet comptable : mieux trier les demandes clients pour réduire les retards",
    excerpt:
      "Périodes fiscales, urgences et demandes incomplètes : comment structurer le flux entrant.",
    date: "2026-04-12",
    readTime: "7 min",
    category: "Cabinet comptable",
    content: [
      "Dans un cabinet comptable, la difficulté n’est pas seulement le volume, mais l’hétérogénéité des messages. Les demandes urgentes se noient facilement parmi les échanges de routine.",
      "Un tri automatisé par thèmes (TVA, paie, bilan, pièces manquantes, urgence client) permet d’orienter chaque message vers la bonne personne sans perdre de temps en dispatch manuel.",
      "L’impact se mesure sur trois axes : moins de relances internes, meilleure visibilité du stock en attente, et délais de traitement plus stables en période de pointe.",
    ],
  },
  {
    slug: "ecole-privee-automatiser-demandes-familles",
    title: "École privée : automatiser les demandes des familles sans dégrader la relation",
    excerpt:
      "Admissions, cantine, facturation, vie scolaire : fluidifier l’administratif tout en restant humain.",
    date: "2026-04-05",
    readTime: "5 min",
    category: "Éducation",
    content: [
      "Les équipes administratives des écoles privées gèrent des demandes très répétitives. Sans standardisation, les réponses varient selon la personne qui traite le message.",
      "Une automatisation bien pensée permet d’envoyer des réponses cohérentes, de guider les familles vers les bons formulaires, et de remonter les cas sensibles rapidement.",
      "Résultat attendu : moins d’emails en attente, meilleure expérience pour les familles, et plus de temps pour les situations complexes.",
    ],
  },
  {
    slug: "tableau-de-bord-qualite-relation-client",
    title: "Tableau de bord qualité : les 5 indicateurs à suivre pour la relation client",
    excerpt:
      "Les métriques qui aident vraiment à piloter les emails, messages et relances au quotidien.",
    date: "2026-03-30",
    readTime: "4 min",
    category: "Pilotage",
    content: [
      "Un bon tableau de bord relation client doit rester lisible. Trop d’indicateurs noient l’action et découragent les équipes.",
      "Commencez avec cinq KPI : volume entrant, temps de première réponse, taux de dossiers en attente, taux de relance convertie, et part des messages urgents traités dans les délais.",
      "L’objectif n’est pas la surveillance, mais l’amélioration continue : identifier les points de friction et prioriser les automatisations à fort impact.",
    ],
  },
  {
    slug: "comment-choisir-automatisation-ia-pme",
    title: "Comment choisir vos premières automatisations IA en PME",
    excerpt:
      "Une grille simple pour prioriser les actions qui génèrent un ROI rapide.",
    date: "2026-03-15",
    readTime: "6 min",
    category: "Stratégie",
    content: [
      "Le piège classique est de vouloir tout automatiser en même temps. En pratique, il vaut mieux cibler deux ou trois cas d’usage répétitifs avec impact direct sur le chiffre d’affaires ou la satisfaction.",
      "Priorisez selon trois critères : fréquence de la tâche, coût du retard, et facilité d’intégration à vos outils actuels.",
      "Un bon démarrage combine souvent tri des demandes, réponses assistées et relances automatiques. Ces briques créent vite des gains visibles pour l’équipe et la direction.",
    ],
  },
  {
    slug: "comment-automatiser-emails-ecole-privee-methode-complete",
    title:
      "Comment automatiser les emails d'une école privée : méthode complète en 7 étapes",
    excerpt:
      "Un plan précis pour admissions, facturation, vie scolaire et demandes parents, avec règles de tri et escalade.",
    date: "2026-05-03",
    readTime: "9 min",
    category: "Éducation",
    content: [
      "Étape 1 - Cartographier les flux pendant 14 jours : listez toutes les boîtes (admissions, scolarité, comptabilité, direction), comptez le volume par thème et identifiez les heures de pic. Sans cette base, vous automatisez au hasard.",
      "Étape 2 - Créer 8 à 12 catégories opérationnelles : Inscription, Réinscription, Facture, Bourse, Cantine, Transport, Absence, Discipline, Documents administratifs, Urgence. Chaque email entrant doit entrer dans une catégorie unique prioritaire.",
      "Étape 3 - Définir des SLA concrets par catégorie : par exemple Urgence < 30 min, Absence < 2 h, Facturation < 24 h, Admission < 24 h. C'est la seule manière de mesurer si l'automatisation améliore réellement le service familles.",
      "Étape 4 - Rédiger des modèles de réponse validés : un accusé de réception intelligent (avec délai), puis des réponses types avec variables (nom élève, classe, période, documents manquants). Gardez 15 à 20 templates maximum pour éviter la complexité.",
      "Étape 5 - Mettre en place le routage interne : Admission vers secrétariat admissions, facture vers comptabilité, vie scolaire vers CPE, litige vers direction. Chaque catégorie doit avoir un propriétaire et un backup quand la personne est absente.",
      "Étape 6 - Ajouter une détection des messages sensibles : harcèlement, santé, contentieux, menace, signalement. Ces emails contournent l'automatisation standard et déclenchent immédiatement une alerte prioritaire à un responsable humain.",
      "Étape 7 - Piloter hebdomadairement : suivez 5 KPI simples (volume, temps de première réponse, % hors SLA, taux de réouverture, satisfaction familles). Ajustez les templates chaque semaine au début, puis chaque mois.",
      "Erreurs à éviter : automatiser sans charte éditoriale, laisser plusieurs équipes répondre sans règles communes, et oublier les périodes de forte charge (rentrée, réinscriptions, examens). Le gain vient de la standardisation, pas seulement de l'outil IA.",
    ],
  },
  {
    slug: "ecole-privee-tri-email-admissions-rentree",
    title:
      "École privée : automatiser le tri des emails d'admission avant la rentrée",
    excerpt:
      "Configuration concrète pour absorber les pics d'emails admissions sans noyer le secrétariat.",
    date: "2026-05-02",
    readTime: "7 min",
    category: "Éducation",
    content: [
      "Commencez par un pipeline en 5 statuts : Nouveau lead, Dossier incomplet, Dossier complet, Entretien planifié, Décision transmise. L'automatisation doit déplacer chaque email vers le bon statut, pas seulement envoyer des réponses.",
      "Définissez les pièces obligatoires par niveau (maternelle, primaire, collège, lycée) et faites partir un email automatique de checklist si un dossier est incomplet. Le message doit lister précisément les documents manquants.",
      "Ajoutez une relance automatique à J+3 puis J+7 pour les dossiers incomplets. Stoppez les relances dès qu'un email parent contient la confirmation d'envoi des pièces, pour éviter l'effet spam.",
      "Créez une règle anti-collision : si un parent écrit plusieurs fois, fusionnez les emails dans le même dossier et conservez un seul fil de réponse. C'est essentiel pour garder un historique propre avant les entretiens.",
      "En période de rentrée, activez un mode 'haute saison' : délais annoncés réalistes, priorité aux dossiers complets, et escalade vers la direction admissions si un dossier stratégique dépasse 48 h sans réponse.",
      "Objectif réaliste en 30 jours : réduire de 30 à 50 % les emails admissions traités manuellement tout en améliorant la perception de réactivité des familles.",
    ],
  },
  {
    slug: "templates-email-ecole-privee-qui-convertissent",
    title:
      "12 templates d'emails pour école privée : répondre vite sans perdre la qualité",
    excerpt:
      "Des modèles prêts à l'emploi pour admissions, absences, facturation et vie scolaire.",
    date: "2026-05-01",
    readTime: "8 min",
    category: "Éducation",
    content: [
      "Template 1 (accusé réception admission), Template 2 (pièce manquante), Template 3 (entretien confirmé), Template 4 (liste d'attente), Template 5 (absence élève), Template 6 (retard), Template 7 (facture émise), Template 8 (rappel impayé), Template 9 (cantine), Template 10 (transport), Template 11 (attestation), Template 12 (escalade direction).",
      "Chaque template doit contenir quatre blocs : contexte, action demandée, délai de traitement, point de contact. Ce cadre réduit les ambiguïtés et limite les relances inutiles.",
      "Évitez les réponses trop longues. Une réponse opérationnelle en école privée fait idéalement 6 à 10 lignes, avec une liste claire des prochaines étapes pour la famille.",
      "Intégrez des variables dynamiques : prénom parent, prénom élève, classe, référence dossier, date limite. Sans personnalisation minimale, les templates semblent impersonnels et génèrent plus de questions.",
      "Mettez en place une revue mensuelle des modèles : supprimez ceux peu utilisés, améliorez ceux qui génèrent des relances, et vérifiez la cohérence avec la politique de l'établissement.",
      "Le meilleur indicateur d'un bon template n'est pas l'ouverture de l'email, mais la réduction du nombre d'allers-retours nécessaires pour clôturer la demande.",
    ],
  },
  {
    slug: "reduire-charge-administrative-secretariat-ecole-privee",
    title:
      "Réduire la charge administrative d'un secrétariat scolaire : plan d'action IA sur 30 jours",
    excerpt:
      "Une feuille de route opérationnelle pour alléger le secrétariat sans sacrifier la qualité de réponse aux familles.",
    date: "2026-05-04",
    readTime: "8 min",
    category: "Éducation",
    content: [
      "Semaine 1 : mesurez la charge réelle. Comptez le nombre d'emails entrants par type (absence, justificatif, inscription, facturation, info générale), le temps moyen de traitement et les demandes qui reviennent le plus. Sans baseline, impossible de prouver le gain.",
      "Semaine 2 : standardisez. Créez une nomenclature unique, un responsable par flux, et 10 à 15 réponses modèles validées par la direction. Cette standardisation réduit immédiatement les doubles traitements et les réponses contradictoires.",
      "Semaine 3 : automatisez les tâches répétitives. Accusés de réception, tri par catégorie, demandes de pièces manquantes, relances sur dossiers incomplets et rappels internes sur tickets non traités.",
      "Semaine 4 : pilotez avec un tableau de bord simple. Suivez volume entrant, temps de première réponse, taux de dossiers hors délai et taux de clôture au premier échange. Ajustez les règles chaque vendredi.",
      "Le gain le plus visible vient souvent de la réduction des interruptions. Quand le secrétariat ne passe plus sa journée à trier, il redevient disponible pour les demandes sensibles et les échanges à forte valeur humaine.",
      "Objectif réaliste : 25 à 40 % de baisse du temps administratif sur les flux répétitifs en 1 à 2 mois, à condition de maintenir la revue continue des règles.",
    ],
  },
  {
    slug: "ia-gestion-absences-ecole-privee-process",
    title:
      "IA pour la gestion des absences en école privée : process précis, messages types et délais",
    excerpt:
      "Comment traiter les absences plus vite avec un workflow clair, conforme et traçable.",
    date: "2026-05-04",
    readTime: "7 min",
    category: "Éducation",
    content: [
      "Étape 1 : centralisez le canal d'entrée (email unique absence@..., formulaire ou WhatsApp dédié) pour éviter les signalements dispersés. L'IA n'est utile que si la donnée arrive dans un flux unique.",
      "Étape 2 : classez automatiquement les absences selon 4 niveaux : information simple, justificatif manquant, absence répétée, cas sensible. Chaque niveau déclenche une action et un délai spécifique.",
      "Étape 3 : envoyez des réponses automatiques contextualisées : confirmation de prise en compte, demande de justificatif avec date limite, rappel des règles internes, et contact référent si besoin.",
      "Étape 4 : escaladez les cas sensibles (absences multiples, signaux de décrochage, motifs préoccupants) vers CPE ou direction sous 2 heures ouvrées. Ces cas doivent sortir du flux standard.",
      "Étape 5 : synchronisez avec la vie scolaire : chaque absence traitée doit mettre à jour le statut dans l'outil de suivi pour éviter les divergences entre email et registre.",
      "KPIs indispensables : délai moyen de traitement d'une absence, % d'absences avec justificatif reçu dans les délais, nombre de relances nécessaires, et nombre de cas escaladés.",
      "En pratique, un bon workflow IA réduit le temps de traitement unitaire et fiabilise la traçabilité, ce qui diminue les litiges et sécurise la relation avec les familles.",
    ],
  },
  {
    slug: "automatiser-prises-rendez-vous-centre-esthetique",
    title:
      "Automatiser les prises de rendez-vous d'un centre esthétique : méthode terrain",
    excerpt:
      "Comment capter les demandes plus vite, proposer des créneaux pertinents et réduire les rendez-vous perdus.",
    date: "2026-05-04",
    readTime: "8 min",
    category: "Centres esthétiques",
    content: [
      "Étape 1 : centralisez les demandes (WhatsApp, Instagram, formulaire web, téléphone retranscrit) dans un flux unique. Tant que les canaux restent séparés, votre équipe perd du temps en ressaisie et en doublons.",
      "Étape 2 : créez un arbre de qualification simple : type de soin, zone concernée, budget indicatif, préférence horaire, premier rendez-vous ou suivi. En 5 questions, vous pouvez orienter vers le bon praticien.",
      "Étape 3 : connectez l'assistant à l'agenda pour proposer des créneaux réels en direct. Le message doit toujours offrir 2 à 3 options claires, puis confirmer automatiquement la réservation avec récapitulatif.",
      "Étape 4 : ajoutez des garde-fous : aucune promesse médicale, escalade humaine si message sensible, et vérification manuelle des cas complexes avant validation finale.",
      "Étape 5 : automatisez les rappels à J-2 et J-1 (avec lien de confirmation). C'est un levier direct pour réduire les no-shows et stabiliser le planning journalier.",
      "KPI à suivre : délai de première réponse, taux de conversion message -> rendez-vous, taux de no-show, taux de reprogrammation et volume de demandes traitées hors horaires d'ouverture.",
      "Un déploiement bien cadré permet souvent de traiter plus de demandes avec la même équipe, tout en améliorant l'expérience client et la perception de professionnalisme.",
    ],
  },
  {
    slug: "repondre-automatiquement-messages-institut-beaute",
    title:
      "Répondre automatiquement aux messages d'un institut : scripts IA qui convertissent",
    excerpt:
      "Des réponses automatiques utiles, humaines et orientées conversion pour WhatsApp et DM.",
    date: "2026-05-04",
    readTime: "7 min",
    category: "Centres esthétiques",
    content: [
      "Le but d'une réponse automatique n'est pas de 'parler à la place' de l'équipe, mais de réduire le temps d'attente perçu. Une première réponse en moins d'une minute augmente fortement les chances de prise de rendez-vous.",
      "Structure de script recommandée : 1) accueil personnalisé, 2) qualification courte, 3) proposition de créneau ou d'étape suivante, 4) transfert humain si nécessaire. Ce format évite les conversations sans fin.",
      "Préparez des scénarios pour les demandes les plus fréquentes : tarif de base, disponibilité, durée d'un soin, contre-indications générales, préparation avant rendez-vous, politique d'annulation.",
      "Ajoutez une détection des signaux sensibles (douleur, réaction, insatisfaction forte). Ces messages doivent être remontés immédiatement à une personne de l'équipe sans réponse automatique standard.",
      "Pour rester premium, adaptez le ton au positionnement de l'institut : rassurant, précis, concis. Évitez les blocs trop longs ; privilégiez des messages courts avec actions claires.",
      "Mesurez ce qui compte : taux de réponse < 5 min, taux de conversion en réservation, et taux de conversations nécessitant reprise humaine. Ces données guident l'amélioration continue des scripts.",
    ],
  },
];

export const blogCategories = Array.from(
  new Set(blogPosts.map((p) => p.category))
).map((name) => ({
  name,
  slug: toCategorySlug(name),
}));
