"use client";

import { usePathname } from "next/navigation";
import { useCallback, useMemo, useState, useSyncExternalStore } from "react";
import { homeCopy, type Locale } from "@/lib/locales/home";
import { whatsappHref } from "@/lib/whatsapp";
import { readLocale, subscribeLocale } from "@/lib/visastep-prefs";

const WA_FLOAT_COLLAPSED_KEY = "visastep-wa-float-collapsed";
const DS160_PATH = "/abd-ds160-formu";
const BASVURU_PREFIX = "/basvuru";

function readCollapsed(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.sessionStorage.getItem(WA_FLOAT_COLLAPSED_KEY) === "1";
  } catch {
    return false;
  }
}

function writeCollapsed(next: boolean) {
  try {
    window.sessionStorage.setItem(WA_FLOAT_COLLAPSED_KEY, next ? "1" : "0");
  } catch {
    /* ignore */
  }
}

function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden>
      <path
        fill="currentColor"
        d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.881 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"
      />
    </svg>
  );
}

export function WhatsAppFloat() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(readCollapsed);

  const locale = useSyncExternalStore(subscribeLocale, readLocale, () => "tr" as Locale);
  const t = useMemo(() => homeCopy[locale], [locale]);
  const a11y = t.a11y;

  const onDs160 = pathname === DS160_PATH;
  const onBasvuru =
    pathname === BASVURU_PREFIX ||
    pathname.startsWith(`${BASVURU_PREFIX}/`);
  const label = onBasvuru
    ? t.whatsappCta.label
    : onDs160
      ? t.landingDs160.cta
      : t.whatsappCta.label;
  const message = onDs160 ? t.landingDs160.message : t.whatsappCta.message;
  const waHref = whatsappHref(message);

  const expand = useCallback(() => {
    setCollapsed(false);
    writeCollapsed(false);
  }, []);

  const collapse = useCallback(() => {
    setCollapsed(true);
    writeCollapsed(true);
  }, []);

  if (collapsed) {
    return (
      <button
        type="button"
        onClick={expand}
        title={a11y.whatsappFloatShow}
        aria-label={`${a11y.whatsappFloatShow}: ${label}`}
        className="wa-float-chrome touch-manipulation fixed top-[38%] z-[60] -translate-y-1/2 rounded-l-xl border border-r-0 border-emerald-600/30 bg-[#25D366] py-3 pl-2.5 pr-1.5 text-white shadow-lg transition hover:bg-[#20bd5a] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#25D366] dark:border-emerald-500/40"
        style={{ right: "max(0px, env(safe-area-inset-right, 0px))" }}
      >
        <WhatsAppGlyph className="h-7 w-7" />
      </button>
    );
  }

  return (
    <div className="wa-float-chrome wa-float-safe pointer-events-none fixed z-[60] flex flex-col items-end gap-2">
      <div className="pointer-events-auto flex flex-col items-end gap-2">
        <button
          type="button"
          onClick={collapse}
          title={a11y.whatsappFloatHide}
          aria-label={a11y.whatsappFloatHide}
          className="touch-manipulation flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-md transition hover:bg-slate-50 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-900 focus-visible:ring-offset-2 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-white dark:focus-visible:ring-sky-500"
        >
          <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <path d="M10 12L6 8l4-4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          title={label}
          aria-label={label}
          className="touch-manipulation flex max-w-[min(100vw-2rem,18rem)] items-center gap-2.5 rounded-full bg-[#25D366] py-3 pl-4 pr-5 text-white shadow-lg ring-4 ring-white/40 transition hover:bg-[#20bd5a] hover:ring-white/60 focus:outline-none focus-visible:ring-4 focus-visible:ring-navy-900 focus-visible:ring-offset-2 dark:ring-slate-900/50 dark:focus-visible:ring-sky-400"
        >
          <WhatsAppGlyph className="h-7 w-7 shrink-0" />
          <span className="text-sm font-semibold leading-tight">{label}</span>
        </a>
      </div>
    </div>
  );
}
