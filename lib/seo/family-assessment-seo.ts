import type { UzunDonemCountrySlug } from "@/lib/assessment/navigation";

/** Aile birleşimi sayfaları — arama için zengin başlık ve açıklama */
export const FAMILY_ASSESSMENT_SEO: Record<
  UzunDonemCountrySlug,
  { title: string; description: string }
> = {
  ispanya: {
    title: "İspanya aile birleşimi uygunluk testi",
    description:
      "İspanya aile birleşimi uygunluk testi henüz hazırlanıyor. Resmi kaynaklarla doğrulanmış evrak listesi ve süreç özeti yakında eklenecek.",
  },
  almanya: {
    title: "Almanya eş birleşimi uygunluk testi",
    description:
      "Almanya aile birleşimi: A1 Almanca, digital.diplo.de veya iDATA, evrak listesi ve sponsor şartları — resmi kaynaklara dayalı özet.",
  },
  hollanda: {
    title: "Hollanda eş birleşimi uygunluk testi",
    description:
      "Hollanda MVV ve Form 9511: IND süreci, evrak listesi ve sponsor şartları — Türkiye'den aile birleşimi hazırlığı.",
  },
  belcika: {
    title: "Belçika eş birleşimi uygunluk testi",
    description:
      "Belçika Visa D ve Visa On Web: IBZ, VFS ve gelir-konut şartları — evli eş birleşimi evrak özeti.",
  },
  fransa: {
    title: "Fransa eş birleşimi uygunluk testi",
    description:
      "Fransa OFII ve Cerfa 11436: uzun süreli vize, gelir ve konut şartları — eş birleşimi rehberi.",
  },
  avusturya: {
    title: "Avusturya eş birleşimi uygunluk testi",
    description:
      "Avusturya RWR+ ve konsolosluk/VFS: A1 Almanca, gelir ve konut — evli eş birleşimi evrak listesi.",
  },
  isvicre: {
    title: "İsviçre eş birleşimi uygunluk testi",
    description:
      "İsviçre SEM ve kanton kuralları: B/C izni, kanton dili A1, büyükelçilik başvurusu — eş birleşimi özeti.",
  },
};
