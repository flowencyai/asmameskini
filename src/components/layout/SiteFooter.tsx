import Link from "next/link";
import { navLinks, siteConfig } from "@/lib/site";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-sky-500/15 bg-background-muted/70">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <p className="font-display text-xl text-foreground">{siteConfig.name}</p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
              {siteConfig.tagline}
            </p>
            <p className="mt-4 text-sm text-muted">
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-foreground hover:underline"
              >
                {siteConfig.email}
              </a>
              <span className="mx-2 text-white/20">·</span>
              <a
                href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                className="text-foreground hover:underline"
              >
                {siteConfig.phone}
              </a>
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              Navigation
            </p>
            <ul className="mt-4 space-y-2">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-foreground/90 hover:text-accent"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              Conversion
            </p>
            <p className="mt-4 text-sm text-muted">
              Un audit gratuit permet d’identifier vos goulots d’étranglement
              (emails, messages, relances) et de prioriser les automatisations à
              fort ROI.
            </p>
            <Link
              href="/contact"
              className="mt-3 inline-block text-sm font-medium text-accent hover:underline"
            >
              Prendre rendez-vous →
            </Link>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-4 border-t border-sky-500/10 pt-8 text-xs text-muted sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <span>© {year} {siteConfig.name}. Tous droits réservés.</span>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6">
            <Link
              href="/mentions-legales"
              className="text-foreground/90 hover:text-accent hover:underline"
            >
              Mentions légales
            </Link>
            <span className="hidden text-sky-500/30 sm:inline">·</span>
            <Link
              href="/politique-confidentialite"
              className="text-foreground/90 hover:text-accent hover:underline"
            >
              Politique de confidentialité
            </Link>
            <span className="hidden text-sky-500/30 sm:inline">·</span>
            <span>
              PME, cabinets et structures de services — accueil client et flux
              administratifs.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
