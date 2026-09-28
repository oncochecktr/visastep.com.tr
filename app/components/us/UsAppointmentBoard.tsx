import Link from "next/link";
import { getUsAppointmentRows } from "@/lib/us-appointments";
import { whatsappHref } from "@/lib/whatsapp";

const ASK =
  "Merhaba, İstanbul / Ankara B1/B2 için bugün görülen en erken randevu gününü soruyorum. Vize türüm:";

export function UsAppointmentBoard({
  compact = false,
  onDark = false,
}: {
  compact?: boolean;
  onDark?: boolean;
}) {
  const noted = getUsAppointmentRows().filter((row) => row.earliestSeen.trim());
  const shell = onDark
    ? "rounded-2xl border border-white/80 bg-white p-5 text-slate-900 shadow-sm sm:p-6"
    : "rounded-2xl border border-slate-200 bg-white p-5 text-slate-900 shadow-sm sm:p-6 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100";
  const muted = onDark ? "text-slate-700" : "text-slate-700 dark:text-slate-200";
  const title = onDark ? "text-navy-900" : "text-navy-900 dark:text-white";

  return (
    <section className={shell}>
      <p className={`text-xs font-semibold uppercase tracking-widest ${onDark ? "text-sky-800" : "text-sky-800 dark:text-sky-200"}`}>
        Güncel randevu
      </p>
      <h2 className={`mt-2 text-xl font-semibold tracking-tight ${title}`}>
        İstanbul ve Ankara gününü sorun
      </h2>
      <p className={`mt-2 text-sm leading-relaxed ${muted}`}>
        Açık gün resmi takvimde anlık değişir. İnternette yazan ay, o günün tarihi değildir. Baktığımız günü WhatsApp’tan söyleriz.
      </p>
      {noted.length > 0 ? (
        <ul className={`mt-4 space-y-1 text-sm ${muted}`}>
          {noted.map((row) => (
            <li key={row.city}>
              <span className="font-semibold">{row.city}:</span> {row.earliestSeen}
              {row.checkedOn.trim() ? ` — ${row.checkedOn}` : ""}
            </li>
          ))}
        </ul>
      ) : null}
      {compact ? (
        <p className="mt-4 text-sm">
          <Link href="/abd-vize-randevu" className="font-semibold text-sky-800 underline underline-offset-2">
            Randevu takibi
          </Link>
        </p>
      ) : (
        <p className="mt-4">
          <a
            href={whatsappHref(ASK)}
            className="inline-flex min-h-11 items-center justify-center rounded-xl bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-800 dark:bg-sky-600"
          >
            Bugünkü günü sorun
          </a>
        </p>
      )}
    </section>
  );
}
