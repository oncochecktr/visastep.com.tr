import { whatsappHref } from "@/lib/whatsapp";
import { exportToJsonString } from "./export";
import type { StoredSubmission } from "./submissions";
import { buildSummaryHtml, type SummarySectionLabels } from "./summary-html";
import { buildWhatsAppApplicationMessage } from "./whatsapp";

function summaryFilename(sub: StoredSubmission, ext: string): string {
  const date = sub.createdAt.slice(0, 10);
  const slug = sub.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/gi, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 40);
  return `visastep-ozet-${date}-${slug || sub.id.slice(0, 8)}.${ext}`;
}

export function downloadSummaryHtml(sub: StoredSubmission, labels: SummarySectionLabels): void {
  const html = buildSummaryHtml(sub.payload, labels, sub.id);
  const blob = new Blob([html], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = summaryFilename(sub, "html");
  anchor.click();
  URL.revokeObjectURL(url);
}

export function downloadSubmissionJson(sub: StoredSubmission): void {
  const json = exportToJsonString(sub.payload, true);
  const blob = new Blob([json], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = summaryFilename(sub, "json");
  anchor.click();
  URL.revokeObjectURL(url);
}

function printSummaryViaIframe(html: string): void {
  const iframe = document.createElement("iframe");
  iframe.setAttribute("title", "VisaStep — yazdır");
  iframe.setAttribute(
    "style",
    "position:fixed;inset:0;width:100%;height:100%;border:0;z-index:99999;background:#fff",
  );
  document.body.appendChild(iframe);

  const runPrint = () => {
    try {
      iframe.contentWindow?.focus();
      iframe.contentWindow?.print();
    } finally {
      window.setTimeout(() => iframe.remove(), 1500);
    }
  };

  const doc = iframe.contentDocument ?? iframe.contentWindow?.document;
  if (!doc) {
    iframe.remove();
    return;
  }
  doc.open();
  doc.write(html);
  doc.close();
  iframe.onload = () => window.setTimeout(runPrint, 350);
  window.setTimeout(runPrint, 800);
}

export function openSummaryPrintView(sub: StoredSubmission, labels: SummarySectionLabels): void {
  const html = buildSummaryHtml(sub.payload, labels, sub.id, { autoPrint: true });
  const blob = new Blob([html], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);

  // noopener kullanılmaz — aksi halde document.write çalışmaz, about:blank kalır
  const win = window.open(url, "_blank");
  if (!win) {
    URL.revokeObjectURL(url);
    printSummaryViaIframe(html);
    return;
  }

  const revoke = () => URL.revokeObjectURL(url);
  try {
    win.addEventListener("load", revoke, { once: true });
  } catch {
    /* cross-origin blob — load event parent'ta olmayabilir */
  }
  window.setTimeout(revoke, 120_000);
}

type WhatsAppLabels = Parameters<typeof buildWhatsAppApplicationMessage>[1];

export function openWhatsAppForSubmission(sub: StoredSubmission, waLabels: WhatsAppLabels): void {
  const message = buildWhatsAppApplicationMessage(sub.payload, waLabels);
  window.open(whatsappHref(message), "_blank", "noopener,noreferrer");
}

export async function shareSubmission(
  sub: StoredSubmission,
  labels: SummarySectionLabels,
  waLabels: WhatsAppLabels,
): Promise<"shared" | "whatsapp-fallback" | "download-fallback"> {
  const html = buildSummaryHtml(sub.payload, labels, sub.id);
  const text = buildWhatsAppApplicationMessage(sub.payload, waLabels);
  const htmlFile = new File([html], summaryFilename(sub, "html"), { type: "text/html;charset=utf-8" });

  if (typeof navigator !== "undefined" && navigator.share) {
    try {
      const payload: ShareData = { title: sub.title, text };
      if (navigator.canShare?.({ files: [htmlFile] })) {
        await navigator.share({ ...payload, files: [htmlFile] });
      } else {
        await navigator.share(payload);
      }
      return "shared";
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return "shared";
    }
  }

  downloadSummaryHtml(sub, labels);
  window.open(whatsappHref(text), "_blank", "noopener,noreferrer");
  return "whatsapp-fallback";
}
