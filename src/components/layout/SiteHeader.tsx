"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks, siteConfig } from "@/lib/site";
import { ButtonLink } from "@/components/ui/Button";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-sky-500/15 bg-background/85 backdrop-blur-xl supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:h-[4.25rem] sm:px-6 lg:px-8">
        <Link href="/" className="flex flex-col gap-0">
          <span className="font-display text-lg tracking-tight text-foreground sm:text-xl">
            {siteConfig.name}
          </span>
          <span className="hidden text-[10px] uppercase tracking-[0.2em] text-muted sm:block">
            Automatisation IA
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-3 py-2 text-sm transition ${
                  active
                    ? "bg-sky-500/15 text-foreground"
                    : "text-muted hover:bg-sky-500/10 hover:text-foreground"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ButtonLink
            href="/contact"
            className="hidden px-4 py-2 text-xs sm:inline-flex sm:px-5 sm:text-sm"
          >
            Audit gratuit
          </ButtonLink>
          <button
            type="button"
            className="rounded-lg p-2 text-foreground md:hidden"
            aria-expanded={open}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-sky-500/15 bg-background/95 px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-sm text-foreground hover:bg-sky-500/10"
              >
                {link.label}
              </Link>
            ))}
            <ButtonLink
              href="/contact"
              className="mt-2 justify-center"
              onClick={() => setOpen(false)}
            >
              Commencer l’audit gratuit
            </ButtonLink>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
