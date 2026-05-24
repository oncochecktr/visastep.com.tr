import { usDosVisaServicesFeeSnapshot } from "../domains/fees/seeds/us-dos-visa-services";
import type { FeeParser, ParseContext, ParseResult } from "./types";
import { isCloudflareBlocked } from "../utils/cloudflare";

function parseUsdAmount(raw: string): number | null {
  const match = /\$(\d+(?:\.\d+)?)/.exec(raw);
  if (!match) return null;
  const value = Number.parseFloat(match[1]);
  return Number.isFinite(value) ? value : null;
}

function parseNonimmigrantMrvRows(html: string): ParseResult["rows"] {
  const rows: ParseResult["rows"] = [];

  const nonPetition = html.match(
    /Non-petition-based nonimmigrant visa \(except E\):[\s\S]{0,120}?\$(\d+(?:\.\d+)?)/i,
  );
  if (nonPetition) {
    const amount = parseUsdAmount(`$${nonPetition[1]}`);
    if (amount != null) {
      rows.push({
        visa_type: "Nonimmigrant MRV — petition gerektirmeyen (B1/B2, F1, M1, J1, vb.)",
        amount,
        currency: "USD",
      });
    }
  }

  const petition = html.match(/Petition based visa categories:[\s\S]{0,120}?\$(\d+(?:\.\d+)?)/i);
  if (petition) {
    const amount = parseUsdAmount(`$${petition[1]}`);
    if (amount != null) {
      rows.push({
        visa_type: "Nonimmigrant MRV — petition gerektiren (H, L, O, P, Q, R)",
        amount,
        currency: "USD",
      });
    }
  }

  const treaty = html.match(
    /E - Treaty Trader\/Investor[\s\S]{0,120}?\$(\d+(?:\.\d+)?)/i,
  );
  if (treaty) {
    const amount = parseUsdAmount(`$${treaty[1]}`);
    if (amount != null) {
      rows.push({
        visa_type: "Nonimmigrant MRV — E (Treaty Trader/Investor)",
        amount,
        currency: "USD",
      });
    }
  }

  const kVisa = html.match(/K [–-] Fianc[eé]\(e\)[\s\S]{0,120}?\$(\d+(?:\.\d+)?)/i);
  if (kVisa) {
    const amount = parseUsdAmount(`$${kVisa[1]}`);
    if (amount != null) {
      rows.push({
        visa_type: "Nonimmigrant MRV — K (nişanlı / ABD vatandaşı eşi)",
        amount,
        currency: "USD",
      });
    }
  }

  return rows;
}

/** US DoS — Fees for Visa Services (nonimmigrant MRV tiers). */
export const usDosVisaServicesFeesParser: FeeParser = {
  version: "1.0.0",
  parse(html: string, context: ParseContext): ParseResult {
    if (isCloudflareBlocked(html)) {
      return {
        rows: [],
        parser_version: `${usDosVisaServicesFeesParser.version}+blocked`,
        confidence: 0,
      };
    }

    const rows = parseNonimmigrantMrvRows(html);

    if (rows.length === 0) {
      return {
        rows: usDosVisaServicesFeeSnapshot,
        parser_version: `${usDosVisaServicesFeesParser.version}+snapshot`,
        confidence: 0.75,
      };
    }

    return {
      rows,
      parser_version: `${usDosVisaServicesFeesParser.version}+${context.source.id}`,
      confidence: rows.length >= 4 ? 0.9 : 0.75,
    };
  },
};

export { usDosVisaServicesFeeSnapshot };
