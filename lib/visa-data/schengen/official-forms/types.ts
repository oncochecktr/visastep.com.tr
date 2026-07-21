/** Kısa süreli Schengen — resmi başvuru formu kanalı (Türkiye'den başvuru). */
export type SchengenFormChannel = "online_required" | "offline_ok" | "hybrid";

/** verified: birincil resmi form/portal linki doğrulandı | partial: yalnızca VFS/operatör | pending: henüz doğrulanmadı */
export type SchengenFormVerification = "verified" | "partial" | "pending";

export type OfficialFormLink = {
  label_tr: string;
  href: string;
  /** Bu link hangi resmi bilgiyi destekler (delil) */
  proves_tr: string;
};

export type SchengenOfficialFormCountry = {
  /** schengen-checklist country key (spain, germany, …) */
  id: string;
  label_tr: string;
  channel: SchengenFormChannel;
  verification: SchengenFormVerification;
  /** Kullanıcıya 1–2 cümle: bu ülke formu nasıl istiyor */
  summary_tr: string;
  applicationCenter: OfficialFormLink;
  online: OfficialFormLink[];
  offline: OfficialFormLink[];
  /** Tüm resmi referanslar (tekrarsız özet; UI'da "Kaynaklar") */
  sources: OfficialFormLink[];
  lastVerified: string;
  notes_tr?: string;
};
