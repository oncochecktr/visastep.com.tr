import type { Locale } from "@/lib/locales/home";
import { locales } from "@/lib/locales/home";

export const LOCALE_STORAGE_KEY = "visastep-locale";
export const LOCALE_CHANGE_EVENT = "visastep-locale-change";

export const THEME_STORAGE_KEY = "visastep-theme";
export const THEME_CHANGE_EVENT = "visastep-theme-change";

export const LARGE_TEXT_STORAGE_KEY = "visastep-large-text";
export const LARGE_TEXT_CHANGE_EVENT = "visastep-large-text-change";

/** Önceki sürümün `localStorage` anahtar adlarından tek seferlik taşıma. */
let legacyKeysMigrated = false;

export function migrateLegacyStorageKeysOnce(): void {
  if (typeof window === "undefined" || legacyKeysMigrated) return;
  legacyKeysMigrated = true;
  try {
    const copy = (oldKey: string, newKey: string) => {
      if (window.localStorage.getItem(newKey) !== null) return;
      const old = window.localStorage.getItem(oldKey);
      if (old !== null) window.localStorage.setItem(newKey, old);
    };
    copy("visapilot-locale", LOCALE_STORAGE_KEY);
    copy("visapilot-theme", THEME_STORAGE_KEY);
    copy("visapilot-large-text", LARGE_TEXT_STORAGE_KEY);
  } catch {
    /* ignore */
  }
}

export type ThemeMode = "light" | "dark" | "system";

export function isLocale(v: string): v is Locale {
  return locales.includes(v as Locale);
}

export function readLocale(): Locale {
  migrateLegacyStorageKeysOnce();
  const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
  return stored && isLocale(stored) ? stored : "tr";
}

export function subscribeLocale(onChange: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", onChange);
  window.addEventListener(LOCALE_CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(LOCALE_CHANGE_EVENT, onChange);
  };
}

export function persistLocale(next: Locale) {
  migrateLegacyStorageKeysOnce();
  window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
  window.dispatchEvent(new Event(LOCALE_CHANGE_EVENT));
}

export function persistTheme(mode: ThemeMode) {
  migrateLegacyStorageKeysOnce();
  window.localStorage.setItem(THEME_STORAGE_KEY, mode);
  window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
}

export function persistLargeText(enabled: boolean) {
  migrateLegacyStorageKeysOnce();
  window.localStorage.setItem(LARGE_TEXT_STORAGE_KEY, enabled ? "1" : "0");
  window.dispatchEvent(new Event(LARGE_TEXT_CHANGE_EVENT));
}

export function readTheme(): ThemeMode {
  migrateLegacyStorageKeysOnce();
  const v = window.localStorage.getItem(THEME_STORAGE_KEY);
  if (v === "light" || v === "dark" || v === "system") return v;
  return "system";
}

export function resolveDark(mode: ThemeMode): boolean {
  if (mode === "dark") return true;
  if (mode === "light") return false;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export function subscribeTheme(onChange: () => void) {
  if (typeof window === "undefined") return () => {};
  const mm = window.matchMedia("(prefers-color-scheme: dark)");
  const handler = () => onChange();
  window.addEventListener("storage", handler);
  window.addEventListener(THEME_CHANGE_EVENT, handler);
  mm.addEventListener("change", handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(THEME_CHANGE_EVENT, handler);
    mm.removeEventListener("change", handler);
  };
}

export function readLargeText(): boolean {
  migrateLegacyStorageKeysOnce();
  return window.localStorage.getItem(LARGE_TEXT_STORAGE_KEY) === "1";
}

export function subscribeLargeText(onChange: () => void) {
  if (typeof window === "undefined") return () => {};
  const handler = () => onChange();
  window.addEventListener("storage", handler);
  window.addEventListener(LARGE_TEXT_CHANGE_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(LARGE_TEXT_CHANGE_EVENT, handler);
  };
}

/** Inline in root layout: migrate old keys, then theme / large-text sınıfları (FOUC azaltma). */
export const visastepBlockingPrefsScript = `(function(){
  try {
    function c(o,n){try{if(localStorage.getItem(n)!==null)return;var v=localStorage.getItem(o);if(v!==null)localStorage.setItem(n,v)}catch(e){}}
    c("visapilot-locale","${LOCALE_STORAGE_KEY}");
    c("visapilot-theme","${THEME_STORAGE_KEY}");
    c("visapilot-large-text","${LARGE_TEXT_STORAGE_KEY}");
    var t = localStorage.getItem("${THEME_STORAGE_KEY}");
    var dark = false;
    if (t === "dark") dark = true;
    else if (t === "light") dark = false;
    else dark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    if (dark) document.documentElement.classList.add("dark");
    if (localStorage.getItem("${LARGE_TEXT_STORAGE_KEY}") === "1") {
      document.documentElement.classList.add("access-large-text");
    }
    var loc = localStorage.getItem("${LOCALE_STORAGE_KEY}");
    if (loc === "en" || loc === "ru" || loc === "tr") document.documentElement.lang = loc;
    if (!localStorage.getItem("visastep-cookie-consent")) {
      document.documentElement.classList.add("vs-cookie-pending");
    }
  } catch (e) {}
})();`;
