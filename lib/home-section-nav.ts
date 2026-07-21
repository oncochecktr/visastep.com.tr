import { UZUN_DONEM_COUNTRIES } from "@/lib/assessment/navigation";
import { WORK_PERMIT_DETAILED_FEE_IDS } from "@/lib/work-permit/registry";

export const HOME_WP_COUNTRY_PARAM = "wp";
export const HOME_FAMILY_COUNTRY_PARAM = "ab";

export const HOME_WP_STORAGE_KEY = "visastep-home-wp-country";
export const HOME_FAMILY_STORAGE_KEY = "visastep-home-family-country";
export const HOME_SCROLL_Y_KEY = "visastep-home-scroll-y";
export const HOME_FORCE_TOP_KEY = "visastep-home-force-top";
export const HOME_SECTION_NAV_EVENT = "visastep-home-section-nav";

/** Ana sayfada bölüme kasıtlı atlama — logo ile temiz ana sayfa ayrımı */
export const HOME_SECTION_HASHES = new Set<HomeScrollSection>([
  "calisma-izni",
  "aile-birlesimi",
]);

export type HomeScrollSection = "calisma-izni" | "aile-birlesimi";

const SLUG_TO_WP_FEE_ID: Record<string, string> = (() => {
  const map: Record<string, string> = {};
  for (const [feeId, code] of Object.entries(WORK_PERMIT_DETAILED_FEE_IDS)) {
    const country = UZUN_DONEM_COUNTRIES.find((c) => c.code === code);
    if (country) map[country.slug] = feeId;
  }
  return map;
})();

const WP_FEE_ID_TO_SLUG: Record<string, string> = Object.fromEntries(
  Object.entries(SLUG_TO_WP_FEE_ID).map(([slug, feeId]) => [feeId, slug]),
);

export function uzunDonemSlugToWpFeeId(slug: string): string | null {
  return SLUG_TO_WP_FEE_ID[slug] ?? null;
}

export function wpFeeIdToUzunDonemSlug(feeId: string): string | null {
  return WP_FEE_ID_TO_SLUG[feeId] ?? null;
}

export function persistHomeWpCountry(feeId: string): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(HOME_WP_STORAGE_KEY, feeId);
    window.dispatchEvent(new Event(HOME_SECTION_NAV_EVENT));
  } catch {
    /* ignore */
  }
}

export function readHomeWpCountry(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.sessionStorage.getItem(HOME_WP_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function persistHomeFamilyCountry(code: string): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(HOME_FAMILY_STORAGE_KEY, code);
    window.dispatchEvent(new Event(HOME_SECTION_NAV_EVENT));
  } catch {
    /* ignore */
  }
}

export function readHomeFamilyCountry(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.sessionStorage.getItem(HOME_FAMILY_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function subscribeHomeSectionNav(onChange: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener(HOME_SECTION_NAV_EVENT, onChange);
  return () => window.removeEventListener(HOME_SECTION_NAV_EVENT, onChange);
}

export function buildHomeWorkPermitHref(feeId?: string | null): string {
  if (!feeId) return "/#calisma-izni";
  return `/?${HOME_WP_COUNTRY_PARAM}=${encodeURIComponent(feeId)}#calisma-izni`;
}

export function buildHomeWorkPermitHrefFromSlug(slug: string): string {
  return buildHomeWorkPermitHref(uzunDonemSlugToWpFeeId(slug));
}

export function buildHomeFamilyHref(countryCode?: string | null): string {
  if (!countryCode) return "/#aile-birlesimi";
  return `/?${HOME_FAMILY_COUNTRY_PARAM}=${encodeURIComponent(countryCode)}#aile-birlesimi`;
}

/** /basvuru/uzun-donem/{slug}/{section} yolundan ana sayfa geri linki */
export function buildHomeHrefFromPathname(pathname: string): string {
  const match = pathname.match(/\/uzun-donem\/([^/]+)\/(calisma-izni|aile-birlesimi)/);
  if (!match) return "/";
  const [, slug, section] = match;
  if (section === "aile-birlesimi") {
    const country = UZUN_DONEM_COUNTRIES.find((c) => c.slug === slug);
    return buildHomeFamilyHref(country?.code ?? null);
  }
  return buildHomeWorkPermitHrefFromSlug(slug);
}

export function syncHomeUrlParam(
  param: typeof HOME_WP_COUNTRY_PARAM | typeof HOME_FAMILY_COUNTRY_PARAM,
  value: string,
  hash: HomeScrollSection,
): void {
  if (typeof window === "undefined") return;
  const url = new URL(window.location.href);
  url.searchParams.set(param, value);
  url.hash = hash;
  const next = `${url.pathname}${url.search}${url.hash}`;
  if (`${window.location.pathname}${window.location.search}${window.location.hash}` !== next) {
    window.history.replaceState(null, "", next);
  }
}

/** Logo / ana sayfa üst — bölüm hash ve sorgu parametrelerini temizler */
export function clearHomeSectionUrl(): void {
  if (typeof window === "undefined") return;
  const url = new URL(window.location.href);
  url.searchParams.delete(HOME_WP_COUNTRY_PARAM);
  url.searchParams.delete(HOME_FAMILY_COUNTRY_PARAM);
  url.hash = "";
  const next = url.pathname || "/";
  if (`${window.location.pathname}${window.location.search}${window.location.hash}` !== next) {
    window.history.replaceState(null, "", next);
  }
}

export function markHomeForceTop(): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(HOME_FORCE_TOP_KEY, "1");
  } catch {
    /* ignore */
  }
}

export function consumeHomeForceTop(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const v = window.sessionStorage.getItem(HOME_FORCE_TOP_KEY);
    if (v) window.sessionStorage.removeItem(HOME_FORCE_TOP_KEY);
    return v === "1";
  } catch {
    return false;
  }
}

export function persistHomeScrollY(y: number): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(HOME_SCROLL_Y_KEY, String(Math.round(y)));
  } catch {
    /* ignore */
  }
}

export function readHomeScrollY(): number | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(HOME_SCROLL_Y_KEY);
    if (!raw) return null;
    const n = Number.parseInt(raw, 10);
    return Number.isFinite(n) && n >= 0 ? n : null;
  } catch {
    return null;
  }
}

export function shouldScrollToHomeSection(section: HomeScrollSection): boolean {
  if (typeof window === "undefined") return false;
  return window.location.hash === `#${section}`;
}

export function scrollToHomeSection(hash: HomeScrollSection): void {
  if (typeof window === "undefined") return;
  const el = document.getElementById(hash);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export function resolveInitialWpCountryId(
  urlCountry: string | null,
  storedCountry: string | null,
  validIds: readonly string[],
  fallback: string,
): string {
  if (urlCountry && validIds.includes(urlCountry)) return urlCountry;
  if (storedCountry && validIds.includes(storedCountry)) return storedCountry;
  return fallback;
}
