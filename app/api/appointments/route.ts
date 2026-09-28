import { NextResponse } from "next/server";
import {
  appointmentEditorConfigured,
  appointmentPasswordOk,
  buildAppointmentFile,
  publishAppointmentFile,
  type AppointmentDraft,
} from "@/lib/github-appointments";
import { getUsAppointmentRows } from "@/lib/us-appointments";

export async function GET() {
  return NextResponse.json({ rows: getUsAppointmentRows() });
}

export async function PUT(request: Request) {
  if (!appointmentEditorConfigured()) {
    return NextResponse.json(
      { error: "Kurulum eksik. Vercel’e APPOINTMENT_EDIT_SECRET ve GITHUB_CONTENTS_TOKEN eklenmeli." },
      { status: 503 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Geçersiz istek." }, { status: 400 });
  }
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Geçersiz istek." }, { status: 400 });
  }

  const raw = body as Record<string, unknown>;
  const password = typeof raw.password === "string" ? raw.password : "";
  if (!appointmentPasswordOk(password)) {
    return NextResponse.json({ error: "Şifre yanlış." }, { status: 401 });
  }

  const draft: AppointmentDraft = {
    istanbul: typeof raw.istanbul === "string" ? raw.istanbul : "",
    ankara: typeof raw.ankara === "string" ? raw.ankara : "",
    checkedOn: typeof raw.checkedOn === "string" ? raw.checkedOn : "",
  };
  if (!draft.checkedOn.trim() || (!draft.istanbul.trim() && !draft.ankara.trim())) {
    return NextResponse.json(
      { error: "Kontrol tarihi ve en az bir şehir gerekli." },
      { status: 400 },
    );
  }

  try {
    const rows = buildAppointmentFile(getUsAppointmentRows(), draft);
    await publishAppointmentFile(rows);
  } catch {
    return NextResponse.json(
      { error: "GitHub kaydı yazılamadı. Anahtarın bu repoda içerik yazma izni olmalı." },
      { status: 502 },
    );
  }

  return NextResponse.json({
    ok: true,
    message: "Kaydedildi. Vercel yayını bitince sitede görünür. Bir iki dakika sürebilir.",
  });
}
