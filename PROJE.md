# VisaStep

## Amaç

- Çevrimiçi vize başvurusu: formlar, belgeler, randevu ve görüşme hazırlığında rehberlik

## Teknoloji

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4

## Dizin ve dosyalar

- `app/layout.tsx` — kök layout, font, varsayılan metadata
- `app/page.tsx` — ana sayfa, `generateMetadata`
- `app/globals.css` — tema renkleri (lacivert), Tailwind `@theme`
- `app/robots.txt` — `app/robots.ts`
- `app/sitemap.xml` — `app/sitemap.ts`
- `app/kvkk/page.tsx` — KVKK aydınlatma metni (TR tam metin; EN/RU bilgilendirici çeviri)
- `app/components/home/HomePage.tsx` — arayüz (navbar, hero, nasıl çalışır, hizmetler, dil seçici, iletişim)
- `app/components/SiteLogo.tsx` — marka: vektör ikon + `siteBrand` (navbar, footer, iletişim)
- `app/components/SiteJsonLd.tsx` — `Organization` JSON-LD + `sameAs`
- `app/components/VisaStepChrome.tsx` — tema / büyük yazı / dil `lang`, atlama bağlantısı

## Çeviriler

- `locales/tr.json`
- `locales/ru.json`
- `locales/en.json`
- `lib/locales/home.ts` — locale birleştirme ve tip

## Statik varlıklar (`public`)

- `favicon.svg` + `app/icon.tsx` — sekme ikonu; VS monogramı (`layout` metadata)
- Navbar / footer / iletişim markası: `app/components/SiteLogo.tsx` (`siteBrand` + aynı ikon; raster logo dosyası yok)

## OG / Apple

- `app/opengraph-image.tsx` — paylaşım görseli (PNG, 1200×630); LinkedIn / X / Facebook önizlemesi
- `app/apple-icon.tsx` — Apple touch (PNG, 512×512)
- `app/components/SiteJsonLd.tsx` — `Organization` şeması + isteğe bağlı `sameAs` (sosyal profil URL’leri)

## Yardımcı modüller

- `lib/site.ts` — site URL (`NEXT_PUBLIC_SITE_URL` üretimde `https://www.visastep.com.tr` olmalı; `.env.example`a bakın; ayrıca `VERCEL_URL`, localhost)
- `lib/seo.ts` — `siteBrand`, `siteTitle`, `siteDescription`, `sitePublicUrl`, `contactEmail`, `contactWhatsappE164`, `contactPhoneDisplay`, `siteOgImage`, anahtar kelimeler
- `lib/social.ts` — `NEXT_PUBLIC_SOCIAL_*` tam URL’lerinden `sameAs` listesi (boş bırakılabilir)
- `lib/visastep-prefs.ts` — dil / tema / büyük yazı `localStorage` (`visastep-*` anahtarları; önceki sürüm tercihleri ilk yüklemede otomatik taşınır)

## SEO

- `metadataBase`, Open Graph (`images` ile `/opengraph-image`), Twitter Card (`summary_large_image`)
- Sayfa bazlı `generateMetadata` (`/`, `/kvkk`) — aynı markalı OG görseli
- Opsiyonel ortam değişkenleri (tam `https://…` profil bağlantıları): `NEXT_PUBLIC_SOCIAL_LINKEDIN`, `NEXT_PUBLIC_SOCIAL_INSTAGRAM`, `NEXT_PUBLIC_SOCIAL_X`, `NEXT_PUBLIC_SOCIAL_FACEBOOK`, `NEXT_PUBLIC_SOCIAL_YOUTUBE`

## Git ve Vercel (private repo, hafif)

1. **GitHub’da** (veya GitLab) yeni repo: **Private**, boş (README ekleme).
2. Yerelde kök dizin `visastep` olmalı; `.gitignore` sayesinde `node_modules`, `.next`, `.vercel`, gerçek `.env` dosyaları **gitmez**; `.env.example` gider.
3. İlk gönderim (remote URL’yi kendi reponla değiştir):

```bash
cd visastep
git add -A
git status   # .env veya .next olmadığından emin ol
git commit -m "VisaStep: ana site, KVKK, SEO ve dağıtım hazırlığı"
git branch -M main
git remote add origin https://github.com/KULLANICI/REPO.git
git push -u origin main
```

4. **Vercel:** New Project → Import Git repo → Framework: Next.js. **Environment variables:** `NEXT_PUBLIC_SITE_URL` = `https://www.visastep.com.tr` (veya kullandığın tam kök). Gerekirse sosyal linkler için `NEXT_PUBLIC_SOCIAL_*` de ekle.
5. **Domain:** Vercel Project → Settings → Domains → `www.visastep.com.tr` / `visastep.com.tr` ekle; DNS’te Vercel’in verdiği kayıtları kullan.
6. Her push’ta Vercel otomatik deploy eder; repoya sadece kaynak kod commitlenir (build çıktısı yok).

## Komutlar

- `npm run dev`
- `npm run build`
- `npm run start`
- `npm run lint`
- `npm run check:brand` — eski marka adlarının koda sızmasını engellemek için tarama
- `npm run test:form` — US export + validation pipeline smoke test

## Başvuru verisi → DS-160

- [`EXTENSION-DS160.md`](./EXTENSION-DS160.md) — **ana yol:** JSON → tarayıcı uzantısı → CEAC alanları (eşleme, tarih, checklist)
- [`GEMINI-DS160.md`](./GEMINI-DS160.md) — opsiyonel LLM notları (yapılandırılmış JSON akışında zorunlu değil)
- Kod: `lib/application-form/export.ts`, `sanitize-export.ts`, `export-validation.ts`
- ABD formu: `/basvuru/abd` — JSON export çalışır (`exportSchema: 2`)
- **Sırada:** Schengen form tasarımı (`/basvuru/schengen`), sonra `EXTENSION-SCHENGEN.md`

## Henüz bağlı olmayanlar

- İletişim formu gönderimi
- Ödeme
- KVKK sayfası tam aydınlatma metni (güncelleme: mevzuat / operasyon değişince)
