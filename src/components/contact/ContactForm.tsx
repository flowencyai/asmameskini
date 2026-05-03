"use client";

import Link from "next/link";
import { useActionState } from "react";
import { Loader2 } from "lucide-react";
import {
  submitAuditRequest,
  type ContactState,
} from "@/app/contact/actions";
import { Button } from "@/components/ui/Button";

/** Objet initial (évite state null qui peut poser problème avec certaines versions de React / DevTools). */
const initialState: ContactState = {};

export function ContactForm() {
  const [state, formAction, pending] = useActionState(
    submitAuditRequest,
    initialState
  );

  if (state.ok) {
    return (
      <div
        className="rounded-2xl border border-sky-400/25 bg-sky-500/10 p-8 text-center"
        role="status"
      >
        <p className="font-display text-xl text-foreground">
          Demande bien reçue
        </p>
        <p className="mt-3 text-muted">
          Nous revenons vers vous sous 24 h ouvrées pour planifier votre audit
          gratuit.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-5">
      {state.error ? (
        <p
          className="rounded-lg border border-red-500/35 bg-red-950/40 px-3 py-2 text-sm text-red-100"
          role="alert"
        >
          {state.error}
        </p>
      ) : null}
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="text-muted">Nom / Prénom *</span>
          <input
            name="name"
            required
            autoComplete="name"
            className="mt-1.5 w-full rounded-xl border border-sky-500/20 bg-sky-950/40 px-4 py-3 text-foreground placeholder:text-muted/50 focus:border-accent/50 focus:outline-none focus:ring-1 focus:ring-accent"
            placeholder="Dr Dupont"
          />
        </label>
        <label className="block text-sm">
          <span className="text-muted">Établissement</span>
          <input
            name="company"
            autoComplete="organization"
            className="mt-1.5 w-full rounded-xl border border-sky-500/20 bg-sky-950/40 px-4 py-3 text-foreground placeholder:text-muted/50 focus:border-accent/50 focus:outline-none focus:ring-1 focus:ring-accent"
            placeholder="Centre ou clinique"
          />
        </label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="text-muted">E-mail *</span>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            className="mt-1.5 w-full rounded-xl border border-sky-500/20 bg-sky-950/40 px-4 py-3 text-foreground placeholder:text-muted/50 focus:border-accent/50 focus:outline-none focus:ring-1 focus:ring-accent"
            placeholder="vous@exemple.fr"
          />
        </label>
        <label className="block text-sm">
          <span className="text-muted">Téléphone</span>
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            className="mt-1.5 w-full rounded-xl border border-sky-500/20 bg-sky-950/40 px-4 py-3 text-foreground placeholder:text-muted/50 focus:border-accent/50 focus:outline-none focus:ring-1 focus:ring-accent"
            placeholder="+33 …"
          />
        </label>
      </div>
      <label className="block text-sm">
        <span className="text-muted">Votre contexte & objectifs *</span>
        <textarea
          name="message"
          required
          rows={5}
          className="mt-1.5 w-full resize-y rounded-xl border border-sky-500/20 bg-sky-950/40 px-4 py-3 text-foreground placeholder:text-muted/50 focus:border-accent/50 focus:outline-none focus:ring-1 focus:ring-accent"
          placeholder="Volume de messages, outils actuels (WhatsApp Business, logiciel agenda…), sites concernés."
        />
      </label>
      <Button type="submit" disabled={pending} className="w-full sm:w-auto">
        {pending ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
            Envoi…
          </>
        ) : (
          "Envoyer ma demande d’audit"
        )}
      </Button>
      <p className="text-xs text-muted">
        En envoyant ce formulaire, vous acceptez d’être recontacté dans le
        cadre de votre demande. Pas de newsletter sans consentement distinct.{" "}
        <Link
          href="/politique-confidentialite"
          className="text-accent hover:underline"
        >
          Politique de confidentialité
        </Link>
        .
      </p>
    </form>
  );
}
