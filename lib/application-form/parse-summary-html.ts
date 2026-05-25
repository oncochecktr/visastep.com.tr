import type { ApplicationExport } from "./types";

const EMBEDDED_SCRIPT_RE =
  /<script[^>]*type=["']application\/vnd\.visastep\.export\+json["'][^>]*>([\s\S]*?)<\/script>/i;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function decodeEmbeddedExport(b64: string): string {
  return Buffer.from(b64.trim(), "base64").toString("utf-8");
}

/** İndirilen veya WhatsApp’tan gelen özet HTML’inden ApplicationExport çıkarır. */
export function parseSummaryHtml(html: string): ApplicationExport | null {
  const match = html.match(EMBEDDED_SCRIPT_RE);
  if (!match?.[1]) return null;

  try {
    const parsed: unknown = JSON.parse(decodeEmbeddedExport(match[1]));
    if (!isRecord(parsed)) return null;
    if (!isRecord(parsed.meta) || !isRecord(parsed.applicant)) return null;
    if (parsed.meta.source !== "visastep-web") return null;
    if (parsed.meta.exportSchema !== 2) return null;
    return parsed as ApplicationExport;
  } catch {
    return null;
  }
}

export function parseSummaryHtmlFile(contents: string): ApplicationExport {
  const payload = parseSummaryHtml(contents);
  if (!payload) {
    throw new Error(
      "VisaStep export bulunamadı. Dosyanın VisaStep özet HTML’i olduğundan emin olun (.html). Doğrudan JSON için «Teknik JSON» indirin.",
    );
  }
  return payload;
}
