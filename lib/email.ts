import { Resend } from "resend";
import { contactEmail, siteBrand } from "@/lib/seo";

export type ContactPayload = {
  name: string;
  email: string;
  message: string;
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

  const { name, email, message } = payload;
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replaceAll("\n", "<br />");

  const { error } = await resend.emails.send({
    from: getFromAddress(),
    to: [getToAddress()],
    replyTo: email,
    subject: `[${siteBrand}] Yeni iletişim: ${name}`,
    text: `Ad: ${name}\nE-posta: ${email}\n\n${message}`,
    html: `
      <p><strong>Ad:</strong> ${safeName}</p>
      <p><strong>E-posta:</strong> <a href="mailto:${safeEmail}">${safeEmail}</a></p>
      <p><strong>Mesaj:</strong></p>
      <p>${safeMessage}</p>
    `,
  });

  if (error) {
    throw error;
  }
}
