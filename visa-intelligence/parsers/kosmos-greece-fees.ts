import { kosmosGreeceFeeSnapshot } from "../domains/fees/seeds/kosmos-greece";
import type { FeeCurrency } from "../models/fee-record";
import type { FeeParser, ParseContext, ParseResult } from "./types";
import { isCloudflareBlocked } from "../utils/cloudflare";

function stripTags(html: string): string {
  return html
    .replace(/&euro;/gi, " EUR ")
    .replace(/&uuml;/gi, "ü")
    .replace(/&ccedil;/gi, "ç")
    .replace(/&ouml;/gi, "ö")
    .replace(/&nbsp;/gi, " ")
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function parseTryAmount(raw: string): number | null {
  const match = /([\d.,]+)\s*(?:₺|TL)/i.exec(raw);
  if (!match) return null;
  const token = match[1];
  const normalized = token.includes(".") && !token.includes(",") ? token.replace(/\./g, "") : token.replace(",", ".");
  const value = Number.parseFloat(normalized);
  return Number.isFinite(value) ? value : null;
}

function parseEurAmount(raw: string): number | null {
  if (/ücretsiz/i.test(raw)) return 0;
  const match = /([\d.,]+)\s*(?:€|EUR)/i.exec(raw);
  if (!match) return null;
  const value = Number.parseFloat(match[1].replace(",", "."));
  return Number.isFinite(value) ? value : null;
}

function normalizeVisaLabel(raw: string): string | null {
  const text = raw.replace(/\s+/g, " ").trim();
  if (!text || /^ücretler$/i.test(text) || /^vize kategorileri$/i.test(text)) return null;
  if (/^ek hizmetler$/i.test(text)) return null;

  if (/^genel vize$/i.test(text)) return "Schengen — genel tarife";
  if (/ermenistan|makedonya|ukrayna|belarus|gürcistan|sırbistan|arnavutluk|karadağ|azerbaycan|moldova|kosova|bosna/i.test(text)) {
    return "Schengen — indirimli ülkeler pasaportu";
  }
  if (/avrupa birliği.*evli|isviçre.*evli/i.test(text)) {
    return "Schengen — AB/İsviçre eşi (vize muaf, hizmet bedeli ödenir)";
  }
  if (/diplomatik.*hizmet pasaport/i.test(text)) {
    return "Schengen — diplomatik/hizmet pasaportu (vize muaf, hizmet bedeli ödenir)";
  }
  if (/0\s*[-–]\s*12\s*yaş/i.test(text)) {
    return "Schengen — 0–12 yaş (vize muaf, hizmet bedeli ödenir)";
  }
  if (/^vize hizmet bedeli$/i.test(text)) return "Kosmos vize hizmet bedeli";
  if (/^ulusal vize hizmet bedeli$/i.test(text)) return "Kosmos ulusal vize hizmet bedeli";
  if (/konsolosluk tarafından belirlenir/i.test(text)) return null;

  return text;
}

function parseKosmosFeeTable(html: string): ParseResult["rows"] {
  const rows: ParseResult["rows"] = [];
  const sectionEnd = html.search(/KOSMOS EK HİZMETLER/i);
  const section = sectionEnd >= 0 ? html.slice(0, sectionEnd) : html;

  for (const chunk of section.split('<div class="row">').slice(1)) {
    const colPattern = /visa-fee-table-column-container[^>]*>([\s\S]*?)<\/div>/gi;
    const cols = [...chunk.matchAll(colPattern)];
    if (cols.length < 2) continue;

    const labelRaw = stripTags(cols[0][1]);
    const feeRaw = stripTags(cols[1][1]);
    const visa_type = normalizeVisaLabel(labelRaw);
    if (!visa_type) continue;

    const tryAmount = parseTryAmount(feeRaw);
    if (tryAmount != null) {
      rows.push({ visa_type, amount: tryAmount, currency: "TRY" satisfies FeeCurrency });
      continue;
    }

    const eurAmount = parseEurAmount(feeRaw);
    if (eurAmount != null) {
      rows.push({ visa_type, amount: eurAmount, currency: "EUR" satisfies FeeCurrency });
    }
  }

  return rows;
}

/** Kosmos Greece pricing — kosmosvize.com.tr/tr-tr/ucretler (fetch via web01 mirror). */
export const kosmosGreeceFeesParser: FeeParser = {
  version: "1.0.0",
  parse(html: string, context: ParseContext): ParseResult {
    if (isCloudflareBlocked(html)) {
      return {
        rows: [],
        parser_version: `${kosmosGreeceFeesParser.version}+blocked`,
        confidence: 0,
      };
    }

    const rows = parseKosmosFeeTable(html);

    if (rows.length === 0) {
      return {
        rows: kosmosGreeceFeeSnapshot,
        parser_version: `${kosmosGreeceFeesParser.version}+snapshot`,
        confidence: 0.75,
      };
    }

    return {
      rows,
      parser_version: `${kosmosGreeceFeesParser.version}+${context.source.id}`,
      confidence: rows.length >= 5 ? 0.92 : 0.75,
    };
  },
};

export { kosmosGreeceFeeSnapshot };
