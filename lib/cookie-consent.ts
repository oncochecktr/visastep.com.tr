export const COOKIE_CONSENT_STORAGE_KEY = "visastep-cookie-consent";
export const COOKIE_CONSENT_CHANGE_EVENT = "visastep-cookie-consent-change";

export type CookieConsentLevel = "essential" | "all";

export type CookieConsentRecord = {
  v: 1;
  level: CookieConsentLevel;
  at: string;
};

export function parseCookieConsent(raw: string | null): CookieConsentRecord | null {
  if (!raw) return null;
  try {
    const data = JSON.parse(raw) as CookieConsentRecord;
    if (data?.v === 1 && (data.level === "essential" || data.level === "all")) return data;
  } catch {
    /* ignore */
  }
  return null;
}

export function readCookieConsent(): CookieConsentRecord | null {
  if (typeof window === "undefined") return null;
  return parseCookieConsent(window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY));
}

export function hasCookieConsent(): boolean {
  return readCookieConsent() !== null;
}

export function persistCookieConsent(level: CookieConsentLevel): void {
  const record: CookieConsentRecord = { v: 1, level, at: new Date().toISOString() };
  window.localStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, JSON.stringify(record));
  document.documentElement.classList.remove("vs-cookie-pending");
  window.dispatchEvent(new Event(COOKIE_CONSENT_CHANGE_EVENT));
}

export function subscribeCookieConsent(onChange: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => onChange();
  window.addEventListener("storage", handler);
  window.addEventListener(COOKIE_CONSENT_CHANGE_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(COOKIE_CONSENT_CHANGE_EVENT, handler);
  };
}

/** Gelecekte analitik scriptleri için — şu an sitede yok. */
export function allowsAnalyticsCookies(): boolean {
  return readCookieConsent()?.level === "all";
}
