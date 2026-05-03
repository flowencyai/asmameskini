import nodemailer from "nodemailer";
import { Resend } from "resend";
import { siteConfig } from "@/lib/site";

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getRecipient(): string {
  return process.env.CONTACT_NOTIFICATION_EMAIL?.trim() || siteConfig.email;
}

function buildEmailParts(payload: {
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
}) {
  const subject = `[Audit gratuit] ${payload.name}`;
  const html = `
<!DOCTYPE html>
<html lang="fr">
<head><meta charset="utf-8" /></head>
<body style="font-family: system-ui, sans-serif; line-height: 1.5; color: #111;">
  <h2 style="margin-top: 0;">Nouvelle demande d’audit gratuit</h2>
  <table style="border-collapse: collapse; max-width: 560px;">
    <tr><td style="padding: 6px 12px 6px 0; vertical-align: top;"><strong>Nom</strong></td><td style="padding: 6px 0;">${escapeHtml(payload.name)}</td></tr>
    <tr><td style="padding: 6px 12px 6px 0; vertical-align: top;"><strong>E-mail</strong></td><td style="padding: 6px 0;"><a href="mailto:${escapeHtml(payload.email)}">${escapeHtml(payload.email)}</a></td></tr>
    <tr><td style="padding: 6px 12px 6px 0; vertical-align: top;"><strong>Téléphone</strong></td><td style="padding: 6px 0;">${payload.phone ? escapeHtml(payload.phone) : "—"}</td></tr>
    <tr><td style="padding: 6px 12px 6px 0; vertical-align: top;"><strong>Établissement</strong></td><td style="padding: 6px 0;">${payload.company ? escapeHtml(payload.company) : "—"}</td></tr>
  </table>
  <p style="margin-top: 20px;"><strong>Message</strong></p>
  <p style="white-space: pre-wrap; margin: 8px 0 0; padding: 12px; background: #f4f4f5; border-radius: 8px;">${escapeHtml(payload.message)}</p>
  <p style="margin-top: 24px; font-size: 12px; color: #666;">Répondre : utilisez « Répondre » (Reply-To = visiteur).</p>
</body>
</html>`;

  const text = [
    `Nouvelle demande d’audit gratuit`,
    ``,
    `Nom : ${payload.name}`,
    `E-mail : ${payload.email}`,
    `Téléphone : ${payload.phone || "—"}`,
    `Établissement : ${payload.company || "—"}`,
    ``,
    `Message :`,
    payload.message,
  ].join("\n");

  return { subject, html, text };
}

async function sendViaSmtp(
  payload: { email: string },
  parts: ReturnType<typeof buildEmailParts>
): Promise<{ ok: true } | { ok: false; message: string }> {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass =
    process.env.SMTP_PASSWORD?.trim() || process.env.SMTP_PASS?.trim();
  const port = Number(process.env.SMTP_PORT ?? "587");

  if (!host || !user || !pass) {
    return {
      ok: false,
      message:
        "SMTP incomplet : renseignez SMTP_HOST, SMTP_USER et SMTP_PASSWORD.",
    };
  }

  const secure =
    port === 465 || String(process.env.SMTP_SECURE).toLowerCase() === "true";

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });

  const from =
    process.env.SMTP_FROM?.trim() ||
    `${siteConfig.name} <${siteConfig.email}>`;

  try {
    await transporter.sendMail({
      from,
      to: getRecipient(),
      replyTo: payload.email,
      subject: parts.subject,
      html: parts.html,
      text: parts.text,
    });
    return { ok: true };
  } catch (err) {
    console.error("[sendViaSmtp]", err);
    const msg =
      err instanceof Error ? err.message : "Erreur d’envoi SMTP inconnue.";
    return {
      ok: false,
      message: `Envoi e-mail impossible (${msg}). Vérifiez SMTP_* dans .env.local.`,
    };
  }
}

async function sendViaResend(
  payload: { email: string },
  parts: ReturnType<typeof buildEmailParts>
): Promise<{ ok: true } | { ok: false; message: string }> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return { ok: false, message: "RESEND_API_KEY manquante." };
  }

  const resend = new Resend(apiKey);
  /* Même logique que la doc Resend : from onboarding@resend.dev tant que le domaine perso n’est pas vérifié */
  const fromRaw =
    process.env.RESEND_FROM_EMAIL?.trim() || "onboarding@resend.dev";

  const { error } = await resend.emails.send({
    from: fromRaw,
    to: getRecipient(),
    replyTo: payload.email,
    subject: parts.subject,
    html: parts.html,
    text: parts.text,
  });

  if (error) {
    console.error("[sendViaResend]", error);
    return {
      ok: false,
      message:
        error.message ||
        "L’envoi du message a échoué. Réessayez plus tard ou appelez-nous.",
    };
  }

  return { ok: true };
}

/**
 * Envoie la notification avec priorité à Resend si RESEND_API_KEY est présent.
 * Sinon fallback SMTP si configuré.
 */
export async function sendAuditNotificationEmail(payload: {
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
}): Promise<{ ok: true } | { ok: false; message: string }> {
  const parts = buildEmailParts(payload);

  const smtpConfigured =
    Boolean(process.env.SMTP_HOST?.trim()) &&
    Boolean(process.env.SMTP_USER?.trim()) &&
    Boolean(
      process.env.SMTP_PASSWORD?.trim() || process.env.SMTP_PASS?.trim()
    );

  if (process.env.RESEND_API_KEY?.trim()) {
    return sendViaResend(payload, parts);
  }

  if (smtpConfigured) {
    return sendViaSmtp(payload, parts);
  }

  return {
    ok: false,
    message:
      "Aucun envoi e-mail configuré. Dans .env.local, renseignez soit SMTP_HOST + SMTP_USER + SMTP_PASSWORD (ex. Brevo gratuit), soit RESEND_API_KEY — voir .env.example.",
  };
}
