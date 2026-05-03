import { CtaSection } from "@/components/home/CtaSection";
import { Hero } from "@/components/home/Hero";
import { ProblemSolution } from "@/components/home/ProblemSolution";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { TargetSectors } from "@/components/home/TargetSectors";
import { siteConfig } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Accueil",
  description: siteConfig.description,
  openGraph: {
    title: `${siteConfig.name} — Automatisation IA`,
    description: siteConfig.description,
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <TargetSectors />
      <ProblemSolution />
      <ServicesPreview />
      <CtaSection />
    </>
  );
}
