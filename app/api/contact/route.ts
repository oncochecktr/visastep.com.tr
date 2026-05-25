import { NextResponse } from "next/server";
import { sendContactEmail } from "@/lib/email";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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

  const { name, email, message, kind, category } = body as Record<string, unknown>;
  const trimmedName = typeof name === "string" ? name.trim() : "";
  const trimmedEmail = typeof email === "string" ? email.trim() : "";
  const trimmedMessage = typeof message === "string" ? message.trim() : "";
  const trimmedKind = kind === "feedback" ? "feedback" : "contact";
  const trimmedCategory =
    category === "suggestion" || category === "complaint" || category === "other" ? category : undefined;

  if (!trimmedName || !trimmedEmail || !trimmedMessage) {
    return NextResponse.json({ error: "missing_fields" }, { status: 400 });
  }

  if (!EMAIL_RE.test(trimmedEmail)) {
    return NextResponse.json({ error: "invalid_email" }, { status: 400 });
  }

  if (trimmedName.length > 200 || trimmedEmail.length > 254 || trimmedMessage.length > 5000) {
    return NextResponse.json({ error: "too_long" }, { status: 400 });
  }

  try {
    await sendContactEmail({
      name: trimmedName,
      email: trimmedEmail,
      message: trimmedMessage,
      kind: trimmedKind,
      category: trimmedCategory,
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact]", err);
    return NextResponse.json({ error: "send_failed" }, { status: 500 });
  }
}
