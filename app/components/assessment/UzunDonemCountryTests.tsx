import Link from "next/link";
import { AssessmentNavCard } from "@/app/components/assessment/AssessmentNavCard";
import {
  uzunDonemTestPath,
  uzunDonemWorkPermitRoadmapPath,
  type UzunDonemCountry,
} from "@/lib/assessment/navigation";

export function UzunDonemCountryTests({ country }: { country: UzunDonemCountry }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <AssessmentNavCard
        href={uzunDonemTestPath(country.slug, "aile-birlesimi")}
        title="Aile birleşimi"
        description="Eş, çocuk veya yakın aile üyesi yanına uzun dönem birleşim başvurusu için evrak ve kanal özeti."
        badge={country.familyTestAvailable ? "Resmi veri" : undefined}
        disabled={!country.familyTestAvailable}
        disabledNote="Yakında"
      />
      <AssessmentNavCard
        href={uzunDonemTestPath(country.slug, "calisma-izni")}
        title="Çalışma izni"
        description="İş sözleşmesi, nitelik ve işveren sürecine göre uzun dönem çalışma izni hazırlığı."
        badge={country.workTestAvailable ? "Metrik önizleme" : undefined}
        disabled={!country.workTestAvailable}
        disabledNote="Yakında"
      />
      {country.workTestAvailable ? (
        <p className="sm:col-span-2">
          <Link
            href={uzunDonemWorkPermitRoadmapPath(country.slug)}
            className="text-sm font-medium text-sky-700 underline decoration-sky-300 underline-offset-2 dark:text-sky-400"
          >
            {country.name} başvuru yol haritası →
          </Link>
        </p>
      ) : null}
    </div>
  );
}
