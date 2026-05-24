export type ExchangeRates = {
  fetchedAt: string;
  /** TRY per 1 unit of foreign currency (TCMB ForexSelling). */
  rates: Partial<Record<"EUR" | "USD" | "GBP", number>>;
  source: "tcmb" | "fallback";
};

const TCMB_URL = "https://www.tcmb.gov.tr/kurlar/today.xml";

/** Son bilinen kurlar — TCMB erişilemezse fallback. */
const FALLBACK_RATES: ExchangeRates = {
  fetchedAt: new Date(0).toISOString(),
  rates: { EUR: 38.5, USD: 36.2, GBP: 45.8 },
  source: "fallback",
};

let memoryRates: ExchangeRates | null = null;
let ratesFetchedAt = 0;
const RATES_TTL_MS = 6 * 60 * 60 * 1000;

function parseTcmbXml(xml: string): Partial<Record<"EUR" | "USD" | "GBP", number>> {
  const rates: Partial<Record<"EUR" | "USD" | "GBP", number>> = {};
  const codes = ["EUR", "USD", "GBP"] as const;

  for (const code of codes) {
    const blockRe = new RegExp(
      `<Currency[^>]*CurrencyCode="${code}"[^>]*>[\\s\\S]*?<ForexSelling>([\\d.]+)</ForexSelling>`,
      "i",
    );
    const match = blockRe.exec(xml);
    if (match) {
      const value = Number.parseFloat(match[1]);
      if (Number.isFinite(value) && value > 0) {
        rates[code] = value;
      }
    }
  }

  return rates;
}

export async function getExchangeRates(forceRefresh = false): Promise<ExchangeRates> {
  const now = Date.now();
  if (!forceRefresh && memoryRates && now - ratesFetchedAt < RATES_TTL_MS) {
    return memoryRates;
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10_000);

    const res = await fetch(TCMB_URL, {
      signal: controller.signal,
      next: { revalidate: 21_600 },
    });
    clearTimeout(timer);

    if (!res.ok) throw new Error(`TCMB HTTP ${res.status}`);

    const xml = await res.text();
    const rates = parseTcmbXml(xml);

    if (Object.keys(rates).length === 0) {
      throw new Error("TCMB parse yielded no rates");
    }

    memoryRates = {
      fetchedAt: new Date().toISOString(),
      rates,
      source: "tcmb",
    };
    ratesFetchedAt = now;
    return memoryRates;
  } catch {
    if (memoryRates) return memoryRates;
    return FALLBACK_RATES;
  }
}

export function fromTry(
  amountTry: number,
  currency: "EUR" | "USD" | "GBP",
  rates: ExchangeRates,
): number | undefined {
  const rate = rates.rates[currency];
  if (!rate) return undefined;
  return Math.round((amountTry / rate) * 100) / 100;
}

export function toTry(
  amount: number,
  currency: "EUR" | "USD" | "GBP" | "TRY",
  rates: ExchangeRates,
): number | undefined {
  if (currency === "TRY") return amount;
  const rate = rates.rates[currency];
  if (!rate) return undefined;
  return Math.round(amount * rate * 100) / 100;
}

export function formatTry(amount: number): string {
  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
    minimumFractionDigits: 2,
  }).format(amount);
}

export function formatAmount(amount: number, currency: string): string {
  if (currency === "TRY") return formatTry(amount);
  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
  }).format(amount);
}
