"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo } from "react";
import { buildHomeHrefFromPathname } from "@/lib/home-section-nav";

type HomeSectionBackLinkProps = {
  label?: string;
  className?: string;
};

/** Yol haritası / test sayfalarında — ana sayfaya seçili ülke ile döner */
export function HomeSectionBackLink({
  label = "Ana sayfa",
  className = "hover:text-sky-700 dark:hover:text-sky-400",
}: HomeSectionBackLinkProps) {
  const pathname = usePathname();
  const href = useMemo(() => buildHomeHrefFromPathname(pathname), [pathname]);

  return (
    <Link href={href} className={className}>
      {label}
    </Link>
  );
}
