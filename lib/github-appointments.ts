import { timingSafeEqual } from "node:crypto";
import type { UsAppointmentRow } from "@/lib/us-appointments";

const REPO = "oncochecktr/visastep.com.tr";
const FILE_PATH = "content/us-appointments.json";
const BRANCH = "main";

export type AppointmentDraft = {
  istanbul: string;
  ankara: string;
  checkedOn: string;
};

function token(): string | null {
  const value = process.env.GITHUB_CONTENTS_TOKEN?.trim();
  return value ? value : null;
}

export function appointmentEditorConfigured(): boolean {
  return Boolean(token() && process.env.APPOINTMENT_EDIT_SECRET?.trim());
}

export function appointmentPasswordOk(password: string): boolean {
  const secret = process.env.APPOINTMENT_EDIT_SECRET?.trim() ?? "";
  const given = password.trim();
  if (!secret || !given) return false;
  const left = Buffer.from(secret);
  const right = Buffer.from(given);
  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

async function github(pathname: string, init?: RequestInit): Promise<Response> {
  const key = token();
  if (!key) throw new Error("missing_token");
  return fetch(`https://api.github.com${pathname}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${key}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "visastep-appointments",
      ...(init?.headers ?? {}),
    },
  });
}

function clip(value: string): string {
  return value.trim().slice(0, 80);
}

export function buildAppointmentFile(current: UsAppointmentRow[], draft: AppointmentDraft): UsAppointmentRow[] {
  const checkedOn = clip(draft.checkedOn);
  const byCity = new Map(current.map((row) => [row.city, row]));
  const istanbul = byCity.get("İstanbul") ?? {
    city: "İstanbul",
    post: "ABD Başkonsolosluğu",
    visaClass: "B1/B2",
    earliestSeen: "",
    checkedOn: "",
  };
  const ankara = byCity.get("Ankara") ?? {
    city: "Ankara",
    post: "ABD Büyükelçiliği",
    visaClass: "B1/B2",
    earliestSeen: "",
    checkedOn: "",
  };
  return [
    { ...istanbul, earliestSeen: clip(draft.istanbul), checkedOn },
    { ...ankara, earliestSeen: clip(draft.ankara), checkedOn },
  ];
}

export async function publishAppointmentFile(rows: UsAppointmentRow[]): Promise<void> {
  const read = await github(`/repos/${REPO}/contents/${FILE_PATH}?ref=${BRANCH}`);
  if (!read.ok) {
    throw new Error(`github_read_${read.status}`);
  }
  const meta = (await read.json()) as { sha?: string };
  if (!meta.sha) throw new Error("github_sha");

  const body = `${JSON.stringify({ rows }, null, 2)}\n`;
  const write = await github(`/repos/${REPO}/contents/${FILE_PATH}`, {
    method: "PUT",
    body: JSON.stringify({
      message: "chore: güncel ABD randevu notu",
      content: Buffer.from(body, "utf8").toString("base64"),
      sha: meta.sha,
      branch: BRANCH,
    }),
  });
  if (!write.ok) {
    throw new Error(`github_write_${write.status}`);
  }
}
