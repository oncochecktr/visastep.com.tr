import { contactEmail } from "@/lib/seo";

type ProtectedEmailProps = {
  email?: string;
  className?: string;
  /** Visible label; defaults to the email address. */
  label?: string;
};

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

/**
 * Cloudflare Email Obfuscation rewrites raw emails/mailto links to
 * `/cdn-cgi/l/email-protection`, which returns 404 for crawlers that do not
 * run the decode script. `email_off` keeps the real mailto in HTML.
 */
export function ProtectedEmail({
  email = contactEmail,
  className,
  label,
}: ProtectedEmailProps) {
  const visible = label ?? email;
  const safeEmail = escapeHtml(email);
  const html = `<!--email_off--><a class="${escapeHtml(className ?? "")}" href="mailto:${safeEmail}">${escapeHtml(visible)}</a><!--/email_off-->`;
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}
