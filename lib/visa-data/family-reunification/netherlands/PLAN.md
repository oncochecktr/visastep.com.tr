# Hollanda — eş / partner aile birleşimi (yol haritası)

Almanya (`de`) ile **aynı dosya mimarisi**; mantık **process-driven (IND)** — konsolosluk tek başına karar vermez, MVV + IND postası merkezdedir.

## Mimari fark (kritik)

| | Almanya | Hollanda |
|---|---------|----------|
| `process_type` | `consulate_driven` | `ind_driven` |
| Karar / süreç | tuerkei.diplo.de bilgi notu | IND + büyükelçilik randevusu |
| `authority` | Alman temsilcilik | `IND` + `Netherlands Worldwide` |
| `timeline` | (boş / ülkeye özel) | `mvv_collection_months`, `refugee_family_months`, `ind_submission_after_embassy_weeks` |
| `route_groups` | `standard_partner` (v1) | v1: `standard_partner` → v2: `eu_law`, `refugee`, `child` |

**Almanya paketini birebir kopyalamıyoruz** — aynı JSON şeması, farklı süreç meta alanları ve conditional anahtarları.

---

## Sprint sırası (kilitle)

```
JSON v1  →  engine v1  →  UI  →  conditional expansion (v2)
```

| Faz | Durum | Çıktı |
|-----|--------|--------|
| **JSON v1** | ✅ | `netherlands-spouse-reunification.json` — evli partner, Form 9511 |
| **engine v1** | ✅ | `netherlands-family-engine.ts` — 7 soru tipi, `standard_partner` |
| **UI** | ✅ | `NetherlandsFamilyAssessment.tsx`, `familyTestAvailable: true`, ana sayfa CTA |
| **JSON v2** | ⬜ | `eu_law`, `refugee`, `child` route_groups + children bloğu |

---

## Paket şeması (`types.ts`)

Zorunlu üst alanlar (tüm ülkeler):

```json
{
  "process_type": "ind_driven",
  "route_groups": ["standard_partner"],
  "authority": {
    "primary": "IND",
    "secondary": "Netherlands Worldwide",
    "embassy_tr": "Ankara / İstanbul — netherlandsworldwide.nl"
  },
  "timeline": {
    "ind_submission_after_embassy_weeks": 3,
    "mvv_collection_months": 3,
    "refugee_family_months": 6
  }
}
```

Belgeler: `documents.base` | `marriage` | `conditional` (NL anahtarları) | `children`.

NL `conditional` anahtarları:

- `sponsor_is_dutch_citizen`
- `sponsor_has_residence_permit`
- `sponsor_is_eu_eea` (v2)
- `sponsor_is_refugee` (v2)
- `previous_marriage_or_death`

Ek alanlar: `income_requirement`, `application_channel`, `title_nl`, `translation_language: "nl" | "en"`.

---

## Resmi kaynaklar (kilitle)

| Kaynak | URL | Ne için |
|--------|-----|---------|
| IND — MVV + oturum | https://ind.nl/en/apply-for-mvv-and-residence-permit-from-abroad | Form 9511, 3 hafta kuralı |
| IND — aile | https://ind.nl/en/family | Gelir, inburgering, muafiyet |
| Netherlands Worldwide (TR) | https://www.netherlandsworldwide.nl/country/turkiye/tr | Randevu checklist |
| Hollanda–Türkiye | https://www.netherlandsandyou.nl/web/turkiye | Temsilcilik |

---

## Motor v1 soruları

| # | Alan | Cevaplar |
|---|------|----------|
| 1 | `sponsor_status` | `dutch_citizen` · `eu_eea_citizen` · `residence_permit_holder` · `refugee_status` |
| 2 | `relationship_type` | `married` · `registered_partnership` · `unmarried_partner` |
| 3 | `inburgering` | `passed` · `exempt` · `not_yet` · `unknown` |
| 4 | `sponsor_income` | `yes` · `no` · `not_applicable` |
| 5 | `mvv_status` | `mvv_required` · `mvv_exempt` · `unsure` |
| 6 | `children_traveling` | `yes` / `no` |
| 7 | `sole_custody` | `yes` · `no` · `not_applicable` |

Çıktı: `eligibility`, `application_channel`, `process_type`, `active_route_groups`, `required_documents`, `warnings`, `blocking_issues`.

---

## Faz 3 — UI (sıradaki)

1. `NetherlandsFamilyAssessment.tsx`
2. `AileBirlesimiAssessmentPage.tsx` — `country.code === "nl"`
3. `navigation.ts` — `hollanda.familyTestAvailable: true`
4. `locales/tr|en|ru.json` — `familyReunification.countries` Hollanda özeti
5. Ana sayfa — “Almanya + Hollanda” CTA metni

---

## Faz 4 — Test & yayın

- [ ] Her belge `notes` + IND kaynak satırı
- [ ] `npm run build`
- [ ] Profiller: güçlü / koşullu / blocked
- [ ] Harç: `ind.nl/en/finance` doğrulama

---

## Dosya haritası

| Dosya | Rol |
|--------|-----|
| `../netherlands-spouse-reunification.json` | Canonical veri v1 |
| `../types.ts` | Paylaşılan şema |
| `../index.ts` | `nl` kaydı |
| `../../../visa-assessment/netherlands-family-*.ts` | Motor v1 |
