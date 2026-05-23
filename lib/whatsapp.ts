import { contactWhatsappE164 } from "@/lib/seo";

export function whatsappHref(message?: string): string {
  const base = `https://wa.me/${contactWhatsappE164}`;
  if (!message?.trim()) return base;
  return `${base}?text=${encodeURIComponent(message.trim())}`;
}
