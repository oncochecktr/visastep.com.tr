"use client";

import { useMemo, useState } from "react";
import type { UsAppointmentRow } from "@/lib/us-appointments";

function todayLabel(): string {
  return new Intl.DateTimeFormat("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Istanbul",
  }).format(new Date());
}

export function AppointmentEditor({ rows }: { rows: UsAppointmentRow[] }) {
  const istanbul = rows.find((row) => row.city === "İstanbul");
  const ankara = rows.find((row) => row.city === "Ankara");
  const [istanbulSeen, setIstanbulSeen] = useState(istanbul?.earliestSeen ?? "");
  const [ankaraSeen, setAnkaraSeen] = useState(ankara?.earliestSeen ?? "");
  const [checkedOn, setCheckedOn] = useState(istanbul?.checkedOn || ankara?.checkedOn || todayLabel());
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<"idle" | "saving" | "ok" | "error">("idle");
  const [message, setMessage] = useState("");

  const fields = useMemo(
    () => [
      ["İstanbul B1/B2", istanbulSeen, setIstanbulSeen] as const,
      ["Ankara B1/B2", ankaraSeen, setAnkaraSeen] as const,
    ],
    [ankaraSeen, istanbulSeen],
  );

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "saving") return;
    setStatus("saving");
    setMessage("");
    try {
      const res = await fetch("/api/appointments", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          istanbul: istanbulSeen,
          ankara: ankaraSeen,
          checkedOn,
          password,
        }),
      });
      const data = (await res.json()) as { message?: string; error?: string };
      if (!res.ok) {
        setStatus("error");
        setMessage(data.error ?? "Kaydedilemedi.");
        return;
      }
      setStatus("ok");
      setPassword("");
      setMessage(data.message ?? "Kaydedildi.");
    } catch {
      setStatus("error");
      setMessage("Bağlantı kurulamadı.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900">
      <label className="block text-sm font-medium text-navy-900 dark:text-slate-100">
        Kontrol tarihi
        <input
          value={checkedOn}
          onChange={(event) => setCheckedOn(event.target.value)}
          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-600 dark:bg-slate-950 dark:text-slate-100"
        />
      </label>
      {fields.map(([label, value, setValue]) => (
        <label key={label} className="block text-sm font-medium text-navy-900 dark:text-slate-100">
          {label} — görülen en erken gün
          <input
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder="Örn. Mart 2027"
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-600 dark:bg-slate-950 dark:text-slate-100"
          />
        </label>
      ))}
      <label className="block text-sm font-medium text-navy-900 dark:text-slate-100">
        Kayıt şifresi
        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          autoComplete="current-password"
          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-600 dark:bg-slate-950 dark:text-slate-100"
        />
      </label>
      <button
        type="submit"
        disabled={status === "saving"}
        className="rounded-xl bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-60 dark:bg-sky-600"
      >
        {status === "saving" ? "Kaydediliyor…" : "Siteye yaz"}
      </button>
      {message ? (
        <p className={`text-sm ${status === "error" ? "text-red-700 dark:text-red-300" : "text-slate-700 dark:text-slate-200"}`}>
          {message}
        </p>
      ) : null}
    </form>
  );
}
