# Hollanda Form 9511 — form doldurma yardımcısı

PDF: **9511 – 2025/8** — *Application for admission and residence 'to stay with a family member'*

## Process-driven (IND)

| Aşama | Kim doldurur | Bizim wizard |
|--------|----------------|--------------|
| Randevu | Büyükelçilik üst kutu + V-numarası | `embassy_registration` — kullanıcı V-numarayı girer |
| Ev sahibi | Başvuru sahibi | `personal` → `signing` (9 adım) |
| 3 hafta içinde | Posta / Zivver → IND Ter Apel | Export + checklist |

## Assessment → Form bağlantısı

| Assessment sorusu | Form alanı |
|-------------------|------------|
| `relationship_type` | `evidence_relationship` |
| `inburgering` | `civic_integration` |
| `sponsor_status` | `sponsor_residence_status` |
| `mvv_status` | (bilgi — TB muafiyeti ile ilişkili değil) |

Uygunluk testinden **“Formu doldur”** ile wizard'a geçişte URL params veya localStorage prefill.

## Bölüm 7 — ek formlar (JSON v2)

Form 9511 tek başına yetmez; seçime göre ekler:

| Seçim | Ek formlar / ekler |
|--------|---------------------|
| Evli / kayıtlı ortaklık | Gelir kanıtı, sponsor beyanı, antecedents, evlilik cüzdanı |
| Evlilik dışı partner | + İlişki beyanı, partner anketi, bekâr belgesi |
| Reşit olmayan çocuk | + Doğum belgesi, velayet, muvafakat |

Bunlar `family-reunification` JSON paketinde; form wizard son adımda **evrak checklist** olarak gösterilir.

## UI route (planlanan)

```
/basvuru/uzun-donem/hollanda/aile-birlesimi/form
  ?from=assessment  (opsiyonel prefill)
```

`formFlow: "longTerm"` — `lib/application-form/flow.ts` genişletmesi.

## Sprint

- [x] PDF alan çıkarımı → `form-9511-family.json`
- [ ] Wizard bileşeni
- [ ] Validate per step
- [ ] Summary HTML (9511 layout)
- [ ] CTA: assessment sonuç → form
