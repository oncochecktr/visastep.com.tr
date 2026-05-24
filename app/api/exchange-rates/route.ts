import { NextResponse } from "next/server";
import { getExchangeRates } from "@/visa-intelligence";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const rates = await getExchangeRates();
    return NextResponse.json(rates, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (err) {
    console.error("[api/exchange-rates]", err);
    return NextResponse.json({ error: "fetch_failed" }, { status: 500 });
  }
}
