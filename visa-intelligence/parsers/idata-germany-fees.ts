import { idataGermanyFeeSnapshot } from "../domains/fees/seeds/idata-germany";
import type { FeeParser, ParseContext, ParseResult } from "./types";
import { isCloudflareBlocked } from "../utils/cloudflare";

function stripTags(html: string): string {
  return html
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function parseEuroAmount(raw: string): number | null {
  const match = /(\d+(?:[.,]\d+)?)\s*€|€\s*(\d+(?:[.,]\d+)?)/i.exec(raw);
  if (!match) return null;
  const num = (match[1] ?? match[2]).replace(",", ".");
  const value = Number.parseFloat(num);
  return Number.isFinite(value) ? value : null;
}

function parseTryAmount(raw: string): number | null {
  const match = /([\d.,]+)\s*TL/i.exec(raw);
  if (!match) return null;
  const normalized = match[1].includes(".") && !match[1].includes(",")
    ? match[1].replace(/\./g, "")
    : match[1].replace(",", ".");
  const value = Number.parseFloat(normalized);
  return Number.isFinite(value) ? value : null;
}

const AGE_COLUMNS = ["0-6", "6-12", "12+"] as const;

function parseSchengenTable(html: string): ParseResult["rows"] {
  const rows: ParseResult["rows"] = [];
  const section = html.match(/Schengen Vize Ücreti[\s\S]*?<table[\s\S]*?<\/table>/i);
  if (!section) return rows;

  const trBlocks = [...section[0].matchAll(/<tr[\s\S]*?<\/tr>/gi)].map((m) => m[0]);
  if (trBlocks.length < 2) return rows;

  const headerCells = [...trBlocks[0].matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/gi)].map((m) =>
    stripTags(m[1]),
  );

  const ageLabels = headerCells.slice(1).map((cell, index) => {
    if (/0\s*[-–]\s*6/i.test(cell)) return "0–6 yaş";
    if (/6\s*[-–]\s*12/i.test(cell)) return "6–12 yaş";
    if (/12\+|12\s*\+/i.test(cell)) return "12+ yaş";
    return AGE_COLUMNS[index] ? `${AGE_COLUMNS[index]} yaş` : `Kolon ${index + 1}`;
  });

  for (const tr of trBlocks.slice(1)) {
    const cells = [...tr.matchAll(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/gi)].map((m) => stripTags(m[1]));
    if (cells.length < 2) continue;

    const category = cells[0];
    if (!category || /Schengen Vize/i.test(category)) continue;

    let categoryLabel = category;
    if (/T\.C\.\s*Vatandaşı\s*Harici/i.test(category)) {
      categoryLabel = "T.C. vatandaşı harici";
    } else if (/T\.C\.\s*Vatanda/i.test(category)) {
      categoryLabel = "T.C. vatandaşı";
    } else if (/Diğer/i.test(category)) {
      categoryLabel = "Diğer ülkeler vatandaşı";
    }

    for (let i = 1; i < cells.length; i++) {
      const amount = parseEuroAmount(cells[i]);
      if (amount == null) continue;
      const age = ageLabels[i - 1] ?? `${i}. kolon`;
      rows.push({
        visa_type: `Schengen — ${categoryLabel} — ${age}`,
        amount,
        currency: "EUR",
      });
    }
  }

  return rows;
}

function parseIdataServiceTable(html: string): ParseResult["rows"] {
  const rows: ParseResult["rows"] = [];
  const section = html.match(/iDATA Hizmet Bedeli[\s\S]*?<table[\s\S]*?<\/table>/i);
  if (!section) return rows;

  const trBlocks = [...section[0].matchAll(/<tr[\s\S]*?<\/tr>/gi)].map((m) => m[0]);
  if (trBlocks.length < 2) return rows;

  const headerCells = [...trBlocks[0].matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/gi)].map((m) =>
    stripTags(m[1]),
  );

  const dataCells = [...trBlocks[1].matchAll(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/gi)].map((m) =>
    stripTags(m[1]),
  );

  for (let i = 0; i < dataCells.length; i++) {
    const amount = parseTryAmount(dataCells[i]);
    if (amount == null) continue;
    const header = headerCells[i] ?? "";
    let age = "6+ yaş";
    if (/0\s*[-–]\s*6/i.test(header)) age = "0–6 yaş";
    else if (/6\s*\+/i.test(header)) age = "6+ yaş";

    rows.push({
      visa_type: `iDATA hizmet bedeli — ${age}`,
      amount,
      currency: "TRY",
    });
  }

  return rows;
}

/** iDATA Germany pricing — idata.com.tr/de/tr/p/ucretlendirme-de */
export const idataGermanyFeesParser: FeeParser = {
  version: "1.0.0",
  parse(html: string, context: ParseContext): ParseResult {
    if (isCloudflareBlocked(html)) {
      return {
        rows: [],
        parser_version: `${idataGermanyFeesParser.version}+blocked`,
        confidence: 0,
      };
    }

    const rows = [...parseSchengenTable(html), ...parseIdataServiceTable(html)];

    if (rows.length === 0) {
      return {
        rows: idataGermanyFeeSnapshot,
        parser_version: `${idataGermanyFeesParser.version}+snapshot`,
        confidence: 0.75,
      };
    }

    return {
      rows,
      parser_version: `${idataGermanyFeesParser.version}+${context.source.id}`,
      confidence: rows.length >= 8 ? 0.9 : 0.7,
    };
  },
};

export { idataGermanyFeeSnapshot };
