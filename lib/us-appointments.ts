import data from "@/content/us-appointments.json";

export type UsAppointmentRow = {
  city: string;
  post: string;
  visaClass: string;
  /** Boşsa o günün kontrolü henüz yazılmamıştır. Örnek: "Mart 2027" */
  earliestSeen: string;
  /** Boşsa kontrol tarihi yok. Örnek: "28 Eylül 2026" */
  checkedOn: string;
};

/** Günlük not: content/us-appointments.json — uydurma tarih yazmayın. */
export function getUsAppointmentRows(): UsAppointmentRow[] {
  return data.rows;
}
