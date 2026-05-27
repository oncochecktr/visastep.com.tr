import type { Metadata } from "next";
import { getSiteUrl } from "@/lib/site";

/** Mutlak canonical URL — pathname `/` ile başlamalı */
export function canonicalUrl(pathname: string): string {
  const base = getSiteUrl();
  const path = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return new URL(path, base).toString();
}

/** Sayfa metadata'sı için canonical + Open Graph url */
export function canonicalAlternates(pathname: string): Metadata["alternates"] {
  const url = canonicalUrl(pathname);
  return { canonical: url };
}

export function pageOpenGraphUrl(pathname: string): URL {
  const path = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return new URL(path, getSiteUrl());
}
