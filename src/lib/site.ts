export const siteConfig = {
  name: "Flowency AI",
  tagline:
    "Automatisation IA pour PME, cabinets et entreprises de services",
  description:
    "Nous aidons les entreprises à automatiser les emails, répondre automatiquement aux messages et trier les demandes clients — pour gagner du temps et ne rien laisser passer. Audit gratuit, déploiement sur mesure.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: "contact@flowencyai.com",
  phone: "06 16 33 07 42",
} as const;

/** Secteurs et types de structures accompagnés */
export const targetSectors = [
  "Centres esthétiques",
  "Cabinets médicaux",
  "Cabinets comptables",
  "Écoles privées",
  "PME & entreprises de services",
  "Services administratifs",
] as const;

export const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/services", label: "Services" },
  { href: "/cas-d-usage", label: "Cas d'usage" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
] as const;

function formatSirenForDisplay(raw: string): string {
  const d = raw.replace(/\D/g, "");
  if (d.length !== 9) return raw;
  return `${d.slice(0, 3)} ${d.slice(3, 6)} ${d.slice(6, 9)}`;
}

/** SIREN Registre national (9 chiffres). Le SIRET Insee = SIREN + NIC (14 chiffres au total). */
const SIREN_ENTREPRISE = "941230807";

/** Mentions légales — compléter si besoin (adresse de domiciliation, etc.). */
export const legalMentions = {
  raisonSociale: "Asma Meskini",
  siren: SIREN_ENTREPRISE,
  statutJuridique: `Entreprise individuelle.

N° SIREN : ${formatSirenForDisplay(SIREN_ENTREPRISE)}

Contact : ${siteConfig.email}`,
  hebergeur: {
    nom: "Vercel Inc.",
    adresse: "340 S Lemon Ave #4133, Walnut, CA 91789, États-Unis",
    siteWeb: "https://vercel.com",
  },
  responsablePublication: "Asma Meskini",
} as const;
