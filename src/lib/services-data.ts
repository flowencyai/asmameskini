import type { LucideIcon } from "lucide-react";
import {
  Bell,
  LayoutDashboard,
  Mail,
  MessageCircle,
  Send,
  ShieldAlert,
  Sparkles,
} from "lucide-react";

export type ServiceItem = {
  slug: string;
  title: string;
  short: string;
  description: string;
  icon: LucideIcon;
  bullets: string[];
};

export const services: ServiceItem[] = [
  {
    slug: "assistant-whatsapp-ia",
    title: "Assistant WhatsApp IA",
    short: "Réponses instantanées, prise de rendez-vous et FAQ 24h.",
    description:
      "Un assistant conversationnel formé sur vos procédures et votre ton : qualification des demandes, orientation vers le bon interlocuteur ou la bonne prestation, et transfert humain lorsque la situation l’exige.",
    icon: MessageCircle,
    bullets: [
      "Disponibilité élargie sans doubler la charge pour votre équipe",
      "Réponses alignées sur votre charte et vos offres",
      "Escalade vers la réception, le secrétariat ou un expert métier",
    ],
  },
  {
    slug: "tri-intelligent-emails",
    title: "Tri intelligent des emails",
    short: "Classement automatique par intention et priorité.",
    description:
      "Les boîtes mail des entreprises et cabinets débordent : demandes clients, fournisseurs, RH, réclamations… Nous structurons le flux pour que l’essentiel soit vu en premier et routé vers la bonne boîte ou personne.",
    icon: Mail,
    bullets: [
      "Catégories : prospect, client, administratif, urgent, etc.",
      "Résumés ou champs extraits pour gagner du temps",
      "Connexion possible à votre CRM, ERP ou agenda",
    ],
  },
  {
    slug: "urgences-messages-sensibles",
    title: "Détection urgences & messages sensibles",
    short: "Alertes en temps réel sur les cas critiques.",
    description:
      "Plaintes, délais réglementaires, données personnelles ou dossiers à risque : le système repère les messages à traiter en priorité et conserve une trace pour le suivi qualité ou les audits.",
    icon: ShieldAlert,
    bullets: [
      "Notifications immédiates (SMS, Slack, email interne)",
      "Réduction du risque juridique et réputationnel",
      "Historique pour conformité et reporting",
    ],
  },
  {
    slug: "relances-devis",
    title: "Relances automatiques de devis",
    short: "Convertissez plus de demandes en signatures ou RDV.",
    description:
      "Séquences sur WhatsApp ou email selon votre cycle de vente et le délai depuis l’envoi du devis ou du dossier, avec arrêt automatique dès réponse du client.",
    icon: Send,
    bullets: [
      "Cadences à J+1, J+3, J+7 (ou sur mesure)",
      "Ton professionnel adapté à votre secteur",
      "Indicateurs de conversion par vague",
    ],
  },
  {
    slug: "rappels-demandes-internes",
    title: "Rappels internes demandes non traitées",
    short: "Rien ne reste sans réponse volontaire.",
    description:
      "Formulaires web, tickets ou emails laissés en attente : rappels automatiques jusqu’à traitement, avec responsables désignés et jalons SLA.",
    icon: Bell,
    bullets: [
      "Escalade si dépassement de délai",
      "Vue partagée équipes support / direction",
      "Moins d’oublis et de double saisie",
    ],
  },
  {
    slug: "google-avis",
    title: "Liens Google Avis après prestation",
    short: "Renforcez votre e-réputation sans charge manuelle.",
    description:
      "Envoi automatique du lien d’avis au bon moment (après rendez-vous, signature ou prestation, avec délai réglable), pour augmenter le volume d’avis authentiques.",
    icon: Sparkles,
    bullets: [
      "Déclenchement selon votre agenda ou votre CRM",
      "Textes personnalisables par site ou marque",
      "Suivi du taux de réponse aux sollicitations",
    ],
  },
  {
    slug: "dashboard-suivi-qc",
    title: "Dashboard de suivi QC",
    short: "Indicateurs et traçabilité pour la qualité.",
    description:
      "Tableau de bord centralisé : temps de réponse, relances, incidents signalés, volumes par canal — pour piloter l’amélioration continue.",
    icon: LayoutDashboard,
    bullets: [
      "KPIs temps de première réponse et de résolution",
      "Exports pour comités et revues qualité",
      "Vue multi-sites pour réseaux et franchises",
    ],
  },
];
