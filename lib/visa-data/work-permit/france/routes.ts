export type FranceWorkRouteId = "talent" | "employee" | "other";

export type FranceWorkRoute = {
  id: FranceWorkRouteId;
  title: string;
  oneLiner: string;
  who: readonly string[];
  core: readonly string[];
  whereApply: string;
  whyGood: readonly string[];
  watchOut: readonly string[];
};

export const FRANCE_WORK_ROUTES_TR: Record<FranceWorkRouteId, FranceWorkRoute> = {
  talent: {
    id: "talent",
    title: "Passeport Talent",
    oneLiner: "Nitelikli profiller için ‘üst kategori’ (alt türlere göre).",
    who: ["Nitelikli uzmanlar", "Araştırmacı", "Yönetici", "Özel kategoriler"],
    core: ["İş/kontrat", "Kategoriye göre şartlar", "Pasaport", "Evrak seti"],
    whereApply: "France-Visas + konsolosluk (TR), sonra Fransa’da oturum adımı.",
    whyGood: ["Doğru profilde daha uygun statü/kolaylık olabilir"],
    watchOut: ["Alt kategori şartları farklıdır; resmi sayfadan doğrula"],
  },
  employee: {
    id: "employee",
    title: "Salarié (çalışan)",
    oneLiner: "İş teklifi/sözleşme odaklı klasik çalışma rotası.",
    who: ["İş teklifi olanlar"],
    core: ["İş sözleşmesi", "İşveren süreçleri", "Pasaport", "Evrak seti"],
    whereApply: "France-Visas + konsolosluk (TR).",
    whyGood: ["İş teklifi varsa net rota"],
    watchOut: ["İşveren onayı/prosedürleri kritik; resmi kaynaktan doğrula"],
  },
  other: {
    id: "other",
    title: "Diğer çalışma rotaları",
    oneLiner: "Başka kategoriler de olabilir (duruma göre).",
    who: ["Özel durumlar"],
    core: ["Kategoriye göre değişir"],
    whereApply: "Resmi kategoriye göre değişir.",
    whyGood: ["Uygun profilde doğru seçenek olabilir"],
    watchOut: ["Genelleme yapmadan resmi kategori seçmek gerekir"],
  },
} as const;

