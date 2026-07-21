"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { consumeHomeForceTop, persistHomeScrollY, readHomeScrollY } from "@/lib/home-section-nav";

function isHomeSectionHash(hash: string): boolean {
  return hash === "#calisma-izni" || hash === "#aile-birlesimi";
}

/** Ana sayfa: logo → üst; geri dönüş → kayıtlı scroll; kasıtlı #bölüm → bölüm bileşenleri kaydırır */
export function HomeScrollManager() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname !== "/") return;

    if (consumeHomeForceTop()) {
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }

    const hash = window.location.hash;
    if (isHomeSectionHash(hash)) return;

    const saved = readHomeScrollY();
    if (saved != null && saved > 64) {
      requestAnimationFrame(() => {
        window.scrollTo({ top: saved, behavior: "auto" });
      });
    }

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        persistHomeScrollY(window.scrollY);
        ticking = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  return null;
}
