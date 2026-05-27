# Uzun dönem resmi form yardımcısı

Schengen `basvuru/schengen` wizard'ına benzer UX; alan tanımları **ülke JSON paketlerinden** gelir.

## Mimari (3 katman)

```
┌─────────────────────────────────────────────────────────┐
│  UI — LongTermFormWizard (henüz yok)                    │
│  StepFormWizard benzeri; paketten adım/alan render      │
└──────────────────────────┬──────────────────────────────┘
                           │
┌──────────────────────────▼──────────────────────────────┐
│  lib/application-form/  (paylaşılan)                    │
│  storage · export · summary-html · submissions depot    │
│  long-term-forms/storage.ts — adım + alan taslağı       │
└──────────────────────────┬──────────────────────────────┘
                           │
┌──────────────────────────▼──────────────────────────────┐
│  lib/visa-data/long-term-forms/                         │
│  types.ts · nl/form-9511-family.json · index.ts           │
└──────────────────────────┬──────────────────────────────┘
                           │
┌──────────────────────────▼──────────────────────────────┐
│  lib/visa-data/family-reunification/  (evrak + motor)   │
│  assessment cevapları → form prefill                      │
└─────────────────────────────────────────────────────────┘
```

## Schengen vs uzun dönem

| | Schengen | Uzun dönem |
|---|----------|------------|
| Alan tanımı | TypeScript (`types.ts`) | JSON paket (`form-9511-family.json`) |
| Adımlar | Sabit 6 | Ülkeye göre (9511: 9 adım) |
| Ek alanlar | Seyahat amacı, masraf | Sponsor, MVV, inburgering, TB, IND postası |
| Export | `buildApplicationExport` | Aynı hat + `formFlow: "longTerm"` |
| Resmi PDF | Yok (konsolosluk formu ayrı) | **9511 alan numaraları** (`section_ref`) |

## Hollanda Form 9511 — çıkarılan bölümler

| Adım | Resmi bölüm | İçerik |
|------|-------------|--------|
| embassy_registration | üst kutu | V-numarası, büyükelçilik tarihi |
| personal | 1.1–1.15 | Kişisel bilgi, pasaport |
| minor_guardian | 1.16–1.18 | 18 altı veli |
| sponsor | 2, 3 | Sponsor NL'de mi + sponsor detay |
| civic_integration | 5 | Inburgering A1 / muafiyet |
| tb_test | 6 | TB beyanı |
| evidence_relationship | 7 | Evli / partner / çocuk |
| communication | 9, 11 | E-posta onayı, MVV, oturum teslim yeri |
| signing | 13–14 | Beyanlar, imza, IND adresi |

Kaynak: Form 9511 — 2025/8 (IND).

## Sprint sırası

1. ✅ **JSON v1** — `form-9511-family.json` (alan çıkarımı)
2. ⬜ **types + index** — registry
3. ⬜ **Wizard v1** — `app/basvuru/uzun-donem/hollanda/9511/page.tsx`
4. ⬜ **Prefill** — assessment → form (`assessment_prefill_map`)
5. ⬜ **Export** — yazdırılabilir özet (Schengen summary-html gibi)
6. ⬜ **9512 / çocuk / AB yolu** — ayrı paketler

## Dosyalar

| Dosya | Rol |
|--------|-----|
| `types.ts` | FormField, FormStep, FormPack şeması |
| `netherlands/form-9511-family.json` | 9511 alanları |
| `netherlands/PLAN.md` | Hollanda form detay planı |
| `index.ts` | `getLongTermFormPack("nl", "family_mvv_9511")` |

## Kullanıcı akışı (hedef)

```
Ana sayfa / Uygunluk testi (7 soru)
    → Evrak listesi + uyarılar
    → "Formu doldurmaya yardım et" CTA
    → 9511 wizard (V-numara, kişisel, sponsor, inburgering…)
    → Yazdır / PDF özet / IND posta checklist
```

Schengen'deki gibi **orijinal PDF'i doldurmuyoruz** — resmi alanları rehberli topluyoruz, kullanıcı kopyalayıp basılı forma veya Zivver'e aktarır.
