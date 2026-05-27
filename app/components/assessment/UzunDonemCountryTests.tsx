import { AssessmentNavCard } from "@/app/components/assessment/AssessmentNavCard";
import {
  uzunDonemTestPath,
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
    </div>
  );
}
