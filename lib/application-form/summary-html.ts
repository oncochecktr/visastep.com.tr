import { exportToJsonString } from "./export";
import type { ApplicationExport } from "./types";

export type SummarySectionLabels = {
  documentTitle: string;
  flowUs: string;
  flowSchengen: string;
  flowGeneral: string;
  exportedAt: string;
  reference: string;
  visaPurpose: string;
  completion: string;
  sections: Record<string, string>;
  fieldLabels: Record<string, string>;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatValue(value: unknown): string {
  if (value === null || value === undefined) return "";
  if (typeof value === "string") return value.trim();
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  if (Array.isArray(value)) {
    const parts = value
      .map((item) => {
        if (typeof item === "string") return item.trim();
        if (isRecord(item)) {
          return Object.entries(item)
            .filter(([, v]) => typeof v === "string" && v.trim())
            .map(([k, v]) => `${k}: ${v}`)
            .join(", ");
        }
        return "";
      })
      .filter(Boolean);
    return parts.join(" · ");
  }
  if (isRecord(value)) {
    return Object.entries(value)
      .filter(([, v]) => !Array.isArray(v) && typeof v !== "object" && String(v).trim())
      .map(([k, v]) => `${k}: ${v}`)
      .join(", ");
  }
  return "";
}

function fieldLabel(labels: SummarySectionLabels, key: string): string {
  return labels.fieldLabels[key] ?? key.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());
}

function renderSection(
  sectionId: string,
  sectionData: Record<string, unknown>,
  labels: SummarySectionLabels,
): string {
  const rows: string[] = [];
  for (const [key, value] of Object.entries(sectionData)) {
    if (Array.isArray(value)) {
      const formatted = formatValue(value);
      if (!formatted) continue;
      rows.push(
        `<tr><th scope="row">${escapeHtml(fieldLabel(labels, key))}</th><td>${escapeHtml(formatted)}</td></tr>`,
      );
      continue;
    }
    if (isRecord(value)) continue;
    const formatted = formatValue(value);
    if (!formatted) continue;
    rows.push(
      `<tr><th scope="row">${escapeHtml(fieldLabel(labels, key))}</th><td>${escapeHtml(formatted)}</td></tr>`,
    );
  }
  if (!rows.length) return "";
  const title = labels.sections[sectionId] ?? sectionId;
  return `
    <section class="vs-section">
      <h2>${escapeHtml(title)}</h2>
      <table><tbody>${rows.join("")}</tbody></table>
    </section>`;
}

export type BuildSummaryHtmlOptions = {
  /** Yazdırma penceresinde yükleme sonrası print() çağır */
  autoPrint?: boolean;
};

export function buildSummaryHtml(
  payload: ApplicationExport,
  labels: SummarySectionLabels,
  submissionId?: string,
  options?: BuildSummaryHtmlOptions,
): string {
  const { meta, applicant } = payload;
  const flowLabel =
    meta.formFlow === "us"
      ? labels.flowUs
      : meta.formFlow === "schengen"
        ? labels.flowSchengen
        : labels.flowGeneral;
  const purpose = meta.visaPurposeLabel || meta.visaPurpose || "—";
  const completion = meta.validation?.completionPercent ?? 0;
  const exported = new Date(meta.exportedAt).toLocaleString("tr-TR");
  const ref = submissionId?.slice(0, 8).toUpperCase() ?? "—";

  const sectionsHtml = Object.entries(applicant)
    .map(([id, block]) => (isRecord(block) ? renderSection(id, block, labels) : ""))
    .filter(Boolean)
    .join("");

  const embeddedJson = btoa(unescape(encodeURIComponent(exportToJsonString(payload, false))));

  return `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(labels.documentTitle)} — ${escapeHtml(ref)}</title>
  <style>
    * { box-sizing: border-box; }
    body { font-family: system-ui, -apple-system, "Segoe UI", sans-serif; color: #0c1a2e; margin: 0; padding: 24px; line-height: 1.45; font-size: 13px; }
    .vs-header { border-bottom: 2px solid #0c1a2e; padding-bottom: 16px; margin-bottom: 24px; }
    .vs-brand { font-size: 20px; font-weight: 700; letter-spacing: -0.02em; }
    .vs-meta { margin-top: 8px; color: #475569; font-size: 12px; }
    .vs-meta span { display: inline-block; margin-right: 16px; }
    .vs-section { margin-bottom: 22px; page-break-inside: avoid; }
    .vs-section h2 {
      font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em;
      color: #0c1a2e; margin: 0 0 10px; padding-bottom: 6px; border-bottom: 1px solid #e2e8f0;
    }
    table { width: 100%; border-collapse: collapse; }
    th, td { text-align: left; vertical-align: top; padding: 6px 8px; border-bottom: 1px solid #f1f5f9; }
    th { width: 38%; font-weight: 600; color: #334155; font-size: 12px; }
    td { color: #0f172a; }
    .vs-footer { margin-top: 32px; padding-top: 12px; border-top: 1px solid #e2e8f0; font-size: 11px; color: #64748b; }
    .vs-no-print { display: block; }
    @media print {
      body { padding: 12px; }
      .vs-no-print { display: none !important; }
    }
  </style>
</head>
<body>
  <header class="vs-header">
    <div class="vs-brand">VisaStep</div>
    <p class="vs-meta">
      <span><strong>${escapeHtml(labels.exportedAt)}:</strong> ${escapeHtml(exported)}</span>
      <span><strong>${escapeHtml(labels.visaPurpose)}:</strong> ${escapeHtml(purpose)}</span>
      <span><strong>${escapeHtml(labels.completion)}:</strong> %${completion}</span>
    </p>
    <p class="vs-meta"><span>${escapeHtml(flowLabel)}</span> · <span>${escapeHtml(labels.reference)}: ${escapeHtml(ref)}</span></p>
  </header>
  <main>${sectionsHtml}</main>
  <footer class="vs-footer">
    <p>Bu belge VisaStep başvuru formundan oluşturulmuştur. Resmi konsolosluk formu değildir.</p>
  </footer>
  <script type="application/vnd.visastep.export+json" class="vs-no-print" aria-hidden="true">${embeddedJson}</script>
  ${
    options?.autoPrint
      ? `<script class="vs-no-print">window.addEventListener("load",function(){setTimeout(function(){window.print()},350)});</script>`
      : ""
  }
</body>
</html>`;
}
