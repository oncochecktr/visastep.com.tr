import { NextResponse } from "next/server";
import { sendFairLeadEmail } from "@/lib/fuar-takvimi/server/lead-email";
import type { FairCountryCode } from "@/lib/fuar-takvimi/types";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const COUNTRIES = new Set<FairCountryCode>(["de", "fr", "nl"]);

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "invalid_body" }, { status: 400 });
  }

  const { firstName, lastName, email, country, fairId, fairTitle } = body as Record<string, unknown>;

  const trimmedFirst = typeof firstName === "string" ? firstName.trim() : "";
  const trimmedLast = typeof lastName === "string" ? lastName.trim() : "";
  const trimmedEmail = typeof email === "string" ? email.trim() : "";
  const trimmedFairId = typeof fairId === "string" ? fairId.trim() : "";
  const trimmedFairTitle = typeof fairTitle === "string" ? fairTitle.trim() : "";
  const trimmedCountry = typeof country === "string" ? country.trim().toLowerCase() : "";

  if (!trimmedFirst || !trimmedLast || !trimmedEmail || !trimmedFairId || !trimmedFairTitle) {
    return NextResponse.json({ error: "missing_fields" }, { status: 400 });
  }

  if (!EMAIL_RE.test(trimmedEmail)) {
    return NextResponse.json({ error: "invalid_email" }, { status: 400 });
  }

  if (!COUNTRIES.has(trimmedCountry as FairCountryCode)) {
    return NextResponse.json({ error: "invalid_country" }, { status: 400 });
  }

  if (
    trimmedFirst.length > 100 ||
    trimmedLast.length > 100 ||
    trimmedEmail.length > 254 ||
    trimmedFairId.length > 120 ||
    trimmedFairTitle.length > 300
  ) {
    return NextResponse.json({ error: "too_long" }, { status: 400 });
  }

  try {
    await sendFairLeadEmail({
      firstName: trimmedFirst,
      lastName: trimmedLast,
      email: trimmedEmail,
      country: trimmedCountry as FairCountryCode,
      fairId: trimmedFairId,
      fairTitle: trimmedFairTitle,
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[fuar-takvimi/lead]", err);
    return NextResponse.json({ error: "send_failed" }, { status: 500 });
  }
}
