import { idataItalyFeeSnapshot } from "../domains/fees/seeds/idata-italy";
import type { FeeParser, ParseContext, ParseResult } from "./types";
import { isCloudflareBlocked } from "../utils/cloudflare";

function stripTags(html: string): string {
  return html
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function parseTryAmount(raw: string): number | null {
  const match = /([\d.,]+)\s*TL/i.exec(raw);
  if (!match) return null;
  const token = match[1];
  const normalized =
    token.includes(".") && !token.includes(",") ? token.replace(/\./g, "") : token.replace(",", ".");
  const value = Number.parseFloat(normalized);
  return Number.isFinite(value) ? value : null;
}

function ageLabelFromHeader(cell: string, index: number): string {
  if (/0\s*[-–]\s*6/i.test(cell)) return "0–6 yaş";
  if (/6\s*[-–]\s*12/i.test(cell)) return "6–12 yaş";
  if (/12\s*\+|12\+/i.test(cell)) return "12+ yaş";
  return `Kolon ${index + 1}`;
}

function normalizeCategory(raw: string): string {
  const text = raw.replace(/\s+/g, " ").trim();
  if (/Eğitim\s*C/i.test(text)) return "Eğitim C (90 gün ve altı)";
  if (/Eğitim\s*D/i.test(text)) return "Eğitim D (90 gün üzeri)";
  if (/Ulusal/i.test(text)) return "Ulusal vize";
  if (/indirimli/i.test(text)) return "Schengen (indirimli tarife)";
  if (/Türk vatandaşı olmayan/i.test(text)) return "Schengen (Türk vatandaşı olmayan)";
  if (/Schengen/i.test(text)) return "Schengen";
  return text;
}

function parseVisaFeeTable(html: string): ParseResult["rows"] {
  const rows: ParseResult["rows"] = [];
  const section = html.match(/Vize Ücreti[\s\S]*?<table[\s\S]*?<\/table>/i);
  if (!section) return rows;

  const trBlocks = [...section[0].matchAll(/<tr[\s\S]*?<\/tr>/gi)].map((m) => m[0]);
  if (trBlocks.length < 2) return rows;

  const headerCells = [...trBlocks[0].matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/gi)].map((m) =>
    stripTags(m[1]),
  );
  const ageLabels = headerCells.slice(1).map((cell, index) => ageLabelFromHeader(cell, index));

  for (const tr of trBlocks.slice(1)) {
    const cells = [...tr.matchAll(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/gi)].map((m) => stripTags(m[1]));
    if (cells.length < 2) continue;

    const category = normalizeCategory(cells[0]);
    if (!category || /^Vize Ücreti$/i.test(category)) continue;

    const allSameAmount =
      cells.slice(1).length > 1 &&
      cells.slice(1).every((cell) => parseTryAmount(cell) === parseTryAmount(cells[1]));

    if (allSameAmount && cells.slice(1).length >= 2) {
      const amount = parseTryAmount(cells[1]);
      if (amount != null) {
        rows.push({
          visa_type: `${category} — tüm yaşlar`,
          amount,
          currency: "TRY",
        });
      }
      continue;
    }

    for (let i = 1; i < cells.length; i++) {
      const amount = parseTryAmount(cells[i]);
      if (amount == null) continue;
      const age = ageLabels[i - 1] ?? `${i}. kolon`;
      rows.push({
        visa_type: `${category} — ${age}`,
        amount,
        currency: "TRY",
      });
    }
  }

  return rows;
}

function parseCoordinationFee(html: string): ParseResult["rows"] {
  const match = html.match(/iDATA Koordinasyon Ücreti[\s\S]{0,400}?([\d.,]+)\s*TL/i);
  if (!match) return [];
  const amount = parseTryAmount(`${match[1]} TL`);
  if (amount == null) return [];
  return [
    {
      visa_type: "iDATA koordinasyon ücreti (tüm vize türleri)",
      amount,
      currency: "TRY",
    },
  ];
}

/** iDATA Italy pricing — idata.com.tr/ita/tr/p/ucretlendirme-ita */
export const idataItalyFeesParser: FeeParser = {
  version: "1.0.0",
  parse(html: string, context: ParseContext): ParseResult {
    if (isCloudflareBlocked(html)) {
      return {
        rows: [],
        parser_version: `${idataItalyFeesParser.version}+blocked`,
        confidence: 0,
      };
    }

    const rows = [...parseVisaFeeTable(html), ...parseCoordinationFee(html)];

    if (rows.length === 0) {
      return {
        rows: idataItalyFeeSnapshot,
        parser_version: `${idataItalyFeesParser.version}+snapshot`,
        confidence: 0.75,
      };
    }

    return {
      rows,
      parser_version: `${idataItalyFeesParser.version}+${context.source.id}`,
      confidence: rows.length >= 10 ? 0.9 : 0.7,
    };
  },
};

export { idataItalyFeeSnapshot };
