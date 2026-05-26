import { sendContactEmail } from "@/lib/email";
import type { FairLeadPayload } from "../types";

export async function sendFairLeadEmail(payload: FairLeadPayload) {
  const name = `${payload.firstName} ${payload.lastName}`.trim();
  const message = [
    "Fuar takvimi — organizatör iletişim talebi",
    "",
    `Ülke: ${payload.country.toUpperCase()}`,
    `Fuar ID: ${payload.fairId}`,
    `Fuar: ${payload.fairTitle}`,
    "",
    "İletişim bilgisi kullanıcıya gösterildi (lead onayı).",
  ].join("\n");

  await sendContactEmail({
    name,
    email: payload.email,
    message,
    kind: "contact",
  });
}
