import { NextResponse } from "next/server";
import { forceRefreshFees, getFees } from "@/visa-intelligence";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const refresh = searchParams.get("refresh") === "1";

  try {
    const result = refresh ? await forceRefreshFees() : await getFees();
    return NextResponse.json(result, {
      headers: {
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    console.error("[api/fees]", err);
    return NextResponse.json({ error: "fetch_failed" }, { status: 500 });
  }
}
