import { blsSpainTouristFeesParser } from "./bls-spain-tourist";
import { blsSlovakiaTourismFeesParser } from "./bls-slovakia-tourism-fees";
import { idataGermanyFeesParser } from "./idata-germany-fees";
import { idataItalyFeesParser } from "./idata-italy-fees";
import { kosmosGreeceFeesParser } from "./kosmos-greece-fees";
import { nlConsularTurkiyeFeesParser } from "./nl-consular-turkiye-fees";
import { vfsNetherlandsTurkeyFeesParser } from "./vfs-netherlands-turkey-fees";
import { vfsBelgiumTurkeyFeesParser } from "./vfs-belgium-turkey-fees";
import { vfsAustriaTurkeyFeesParser } from "./vfs-austria-turkey-fees";
import { vfsSwitzerlandTurkeyFeesParser } from "./vfs-switzerland-turkey-fees";
import { plConsularTurkiyeFeesParser } from "./pl-consular-turkiye-fees";
import { vfsPolandTurkeyFeesParser } from "./vfs-poland-turkey-fees";
import { czConsularMzvFeesParser } from "./cz-consular-mzv-fees";
import { vfsCzechiaTurkeyFeesParser } from "./vfs-czechia-turkey-fees";
import { asVisaSchengenFeesParser } from "./as-visa-schengen-fees";
import { vfsCroatiaTurkeyFeesParser } from "./vfs-croatia-turkey-fees";
import { vfsLuxembourgTurkeyFeesParser } from "./vfs-luxembourg-turkey-fees";
import { vfsMaltaTurkeyFeesParser } from "./vfs-malta-turkey-fees";
import { vfsDenmarkTurkeyFeesParser } from "./vfs-denmark-turkey-fees";
import { vfsEstoniaTurkeyFeesParser } from "./vfs-estonia-turkey-fees";
import { vfsFinlandTurkeyFeesParser } from "./vfs-finland-turkey-fees";
import { vfsNorwayTurkeyFeesParser } from "./vfs-norway-turkey-fees";
import { vfsLithuaniaTurkeyFeesParser } from "./vfs-lithuania-turkey-fees";
import { vfsLatviaTurkeyFeesParser } from "./vfs-latvia-turkey-fees";
import { usDosVisaServicesFeesParser } from "./us-dos-visa-services-fees";
import type { FeeCurrency } from "../models/fee-record";
import type { FeeParser, ParseContext, ParseResult } from "./types";

const CURRENCY_RE = /\b(EUR|USD|GBP|TRY|€|\$|£)\b/i;
const AMOUNT_RE = /(\d[\d.,]*)/;

function normalizeCurrency(raw: string): FeeCurrency | null {
  const upper = raw.trim().toUpperCase();
  if (upper === "€" || upper === "EUR") return "EUR";
  if (upper === "$" || upper === "USD") return "USD";
  if (upper === "£" || upper === "GBP") return "GBP";
  if (upper === "TRY" || upper === "TL") return "TRY";
  return null;
}

function parseAmount(raw: string): number | null {
  const cleaned = raw.replace(/[^\d.,]/g, "").trim();
  if (!cleaned) return null;

  // 1.234,56 → European
  if (/^\d{1,3}(\.\d{3})+,\d{2}$/.test(cleaned)) {
    return Number.parseFloat(cleaned.replace(/\./g, "").replace(",", "."));
  }
  // 1,234.56 → US
  if (/^\d{1,3}(,\d{3})+\.\d{2}$/.test(cleaned)) {
    return Number.parseFloat(cleaned.replace(/,/g, ""));
  }
  // 80,00 or 80.00
  const normalized = cleaned.includes(",") && !cleaned.includes(".")
    ? cleaned.replace(",", ".")
    : cleaned;
  const value = Number.parseFloat(normalized);
  return Number.isFinite(value) ? value : null;
}

function stripTags(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Basit HTML tablo parser — ilk sprint için genel amaçlı. */
export const genericHtmlTableParser: FeeParser = {
  version: "1.0.0",
  parse(html: string, context: ParseContext): ParseResult {
    const rows: ParseResult["rows"] = [];
    const tableMatches = html.matchAll(/<table[\s\S]*?<\/table>/gi);

    for (const tableMatch of tableMatches) {
      const table = tableMatch[0];
      const trMatches = table.matchAll(/<tr[\s\S]*?<\/tr>/gi);

      for (const trMatch of trMatches) {
        const cells = [...trMatch[0].matchAll(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/gi)].map((m) =>
          stripTags(m[1]),
        );
        if (cells.length < 2) continue;

        const visa_type = cells[0];
        const feeCell = cells.slice(1).join(" ");
        const amountMatch = AMOUNT_RE.exec(feeCell);
        const currencyMatch = CURRENCY_RE.exec(feeCell);

        if (!amountMatch) continue;
        const amount = parseAmount(amountMatch[1]);
        const currency = currencyMatch ? normalizeCurrency(currencyMatch[1]) : null;
        if (amount == null || !currency || !visa_type) continue;

        rows.push({ visa_type, amount, currency });
      }
    }

    return {
      rows,
      parser_version: `${genericHtmlTableParser.version}+${context.source.id}`,
      confidence: rows.length > 0 ? 0.7 : 0,
    };
  },
};

const parserRegistry: Record<string, FeeParser> = {
  genericHtmlTable: genericHtmlTableParser,
  blsSpainTouristFees: blsSpainTouristFeesParser,
  blsSlovakiaTourismFees: blsSlovakiaTourismFeesParser,
  idataGermanyFees: idataGermanyFeesParser,
  idataItalyFees: idataItalyFeesParser,
  kosmosGreeceFees: kosmosGreeceFeesParser,
  nlConsularTurkiyeFees: nlConsularTurkiyeFeesParser,
  vfsNetherlandsTurkeyFees: vfsNetherlandsTurkeyFeesParser,
  vfsBelgiumTurkeyFees: vfsBelgiumTurkeyFeesParser,
  vfsAustriaTurkeyFees: vfsAustriaTurkeyFeesParser,
  vfsSwitzerlandTurkeyFees: vfsSwitzerlandTurkeyFeesParser,
  plConsularTurkiyeFees: plConsularTurkiyeFeesParser,
  vfsPolandTurkeyFees: vfsPolandTurkeyFeesParser,
  czConsularMzvFees: czConsularMzvFeesParser,
  vfsCzechiaTurkeyFees: vfsCzechiaTurkeyFeesParser,
  asVisaSchengenFees: asVisaSchengenFeesParser,
  vfsCroatiaTurkeyFees: vfsCroatiaTurkeyFeesParser,
  vfsLuxembourgTurkeyFees: vfsLuxembourgTurkeyFeesParser,
  vfsMaltaTurkeyFees: vfsMaltaTurkeyFeesParser,
  vfsDenmarkTurkeyFees: vfsDenmarkTurkeyFeesParser,
  vfsEstoniaTurkeyFees: vfsEstoniaTurkeyFeesParser,
  vfsFinlandTurkeyFees: vfsFinlandTurkeyFeesParser,
  vfsNorwayTurkeyFees: vfsNorwayTurkeyFeesParser,
  vfsLithuaniaTurkeyFees: vfsLithuaniaTurkeyFeesParser,
  vfsLatviaTurkeyFees: vfsLatviaTurkeyFeesParser,
  usDosVisaServicesFees: usDosVisaServicesFeesParser,
};

export function getParser(name: string): FeeParser | undefined {
  return parserRegistry[name];
}

export function registerParser(name: string, parser: FeeParser): void {
  parserRegistry[name] = parser;
}
