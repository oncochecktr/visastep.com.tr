import {
  asVisaSchengenFeeSnapshotForCountry,
  asVisaHungaryFeeSnapshot,
  asVisaPortugalFeeSnapshot,
  asVisaSloveniaFeeSnapshot,
} from "../domains/fees/seeds/as-visa-schengen";
import type { FeeParser, ParseContext, ParseResult } from "./types";
import { isCloudflareBlocked } from "../utils/cloudflare";

function decodeHtmlEntities(html: string): string {
  return html
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">");
}

function parseEuroAmount(raw: string): number | null {
  const match = /(\d+(?:[.,]\d+)?)\s*€/.exec(raw);
  if (!match) return null;
  const value = Number.parseFloat(match[1].replace(",", "."));
  return Number.isFinite(value) ? value : null;
}

function parseMainTable(html: string): { adultVisa: number; serviceFee: number; reducedVisa: number } | null {
  const decoded = decodeHtmlEntities(html);

  const schengenSection = /C tipi Schengen[\s\S]{0,1500}/i.exec(decoded)?.[0];
  if (!schengenSection) return null;

  const centerAmounts = [...schengenSection.matchAll(/<CENTER>(\d+(?:[.,]\d+)?)€<\/CENTER>/gi)]
    .map((match) => parseEuroAmount(`${match[1]}€`))
    .filter((value): value is number => value != null);

  if (centerAmounts.length < 2) return null;

  const [adultVisa, serviceFee] = centerAmounts;

  const reducedMatch =
    /Azerbaycan[\s\S]{0,200}?<CENTER>(\d+(?:[.,]\d+)?)€<\/CENTER>/i.exec(decoded);
  const reducedVisa = reducedMatch ? parseEuroAmount(`${reducedMatch[1]}€`) : 35;

  return {
    adultVisa,
    serviceFee,
    reducedVisa: reducedVisa ?? 35,
  };
}

function childConsularForCountry(country: string): number {
  return country === "hungary" ? 0 : 45;
}

function buildRows(country: string, table: { adultVisa: number; serviceFee: number; reducedVisa: number }): ParseResult["rows"] {
  const child612 = childConsularForCountry(country);

  return [
    { visa_type: "Schengen — standart harç (12+ yaş)", amount: table.adultVisa, currency: "EUR" },
    { visa_type: "Schengen — 6–12 yaş", amount: child612, currency: "EUR" },
    { visa_type: "Schengen — 0–6 yaş (ücretsiz)", amount: 0, currency: "EUR" },
    {
      visa_type: "AS Visa hizmet bedeli (VAC başvurusu, nakit EUR)",
      amount: table.serviceFee,
      currency: "EUR",
    },
    {
      visa_type: "Schengen — kolaylaştırma anlaşması ülkeleri (konsolosluk)",
      amount: table.reducedVisa,
      currency: "EUR",
    },
  ];
}

/** AS Visa — Portekiz / Macaristan / Slovenya ücretlendirme sayfası. */
export const asVisaSchengenFeesParser: FeeParser = {
  version: "1.0.0",
  parse(html: string, context: ParseContext): ParseResult {
    if (isCloudflareBlocked(html)) {
      return {
        rows: [],
        parser_version: `${asVisaSchengenFeesParser.version}+blocked`,
        confidence: 0,
      };
    }

    const table = parseMainTable(html);
    const country = context.source.country;

    if (!table) {
      return {
        rows: asVisaSchengenFeeSnapshotForCountry(country),
        parser_version: `${asVisaSchengenFeesParser.version}+snapshot`,
        confidence: 0.75,
      };
    }

    const rows = buildRows(country, table);

    return {
      rows,
      parser_version: `${asVisaSchengenFeesParser.version}+${context.source.id}`,
      confidence: rows.length >= 4 ? 0.92 : 0.75,
    };
  },
};

export { asVisaPortugalFeeSnapshot, asVisaHungaryFeeSnapshot, asVisaSloveniaFeeSnapshot };
