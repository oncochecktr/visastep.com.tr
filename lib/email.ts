import { Resend } from "resend";
import { contactEmail, siteBrand } from "@/lib/seo";

export type ContactKind = "contact" | "feedback";

export type FeedbackCategory = "suggestion" | "complaint" | "other";

export type ContactPayload = {
  name: string;
  email: string;
  message: string;
  kind?: ContactKind;
  category?: FeedbackCategory;
};

function getResendClient() {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return null;
  return new Resend(apiKey);
}

function getFromAddress() {
  return process.env.RESEND_FROM ?? `VisaStep <onboarding@resend.dev>`;
}

function getToAddress() {
  return process.env.CONTACT_TO_EMAIL ?? contactEmail;
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export async function sendContactEmail(payload: ContactPayload) {
  const resend = getResendClient();
  if (!resend) {
    throw new Error("RESEND_API_KEY is not configured");
  }

  const { name, email, message, kind = "contact", category } = payload;
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replaceAll("\n", "<br />");

  const categoryLabels: Record<FeedbackCategory, string> = {
    suggestion: "Öneri",
    complaint: "Şikayet",
    other: "Diğer",
  };
  const categoryLine =
    kind === "feedback" && category && category in categoryLabels
      ? `\nKonu: ${categoryLabels[category as FeedbackCategory]}`
      : "";
  const subject =
    kind === "feedback"
      ? `[${siteBrand}] Öneri / geri bildirim: ${name}`
      : `[${siteBrand}] Yeni iletişim: ${name}`;

  const { error } = await resend.emails.send({
    from: getFromAddress(),
    to: [getToAddress()],
    replyTo: email,
    subject,
    text: `Ad: ${name}\nE-posta: ${email}${categoryLine}\n\n${message}`,
    html: `
      <p><strong>Ad:</strong> ${safeName}</p>
      <p><strong>E-posta:</strong> <a href="mailto:${safeEmail}">${safeEmail}</a></p>
      ${kind === "feedback" && category ? `<p><strong>Konu:</strong> ${escapeHtml(categoryLabels[category])}</p>` : ""}
      <p><strong>Mesaj:</strong></p>
      <p>${safeMessage}</p>
    `,
  });

  if (error) {
    throw error;
  }
}
