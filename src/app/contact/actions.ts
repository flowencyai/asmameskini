"use server";

import { sendAuditNotificationEmail } from "@/lib/email/send-audit-notification";

export type ContactState = {
  ok?: boolean;
  error?: string;
};

export async function submitAuditRequest(
  _prev: ContactState,
  formData: FormData
): Promise<ContactState> {
  try {
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const company = String(formData.get("company") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    if (!name || name.length < 2) {
      return { error: "Indiquez un nom valide." };
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return { error: "Adresse e-mail invalide." };
    }
    if (!message || message.length < 10) {
      return {
        error: "Décrivez brièvement vos besoins (10 caractères minimum).",
      };
    }

    const sent = await sendAuditNotificationEmail({
      name,
      email,
      phone,
      company,
      message,
    });

    if (!sent.ok) {
      return { error: sent.message };
    }

    return { ok: true };
  } catch (err) {
    console.error("[submitAuditRequest]", err);
    return {
      error:
        "Une erreur technique s’est produite à l’envoi. Réessayez ou contactez-nous par téléphone.",
    };
  }
}
