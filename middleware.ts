import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

const APEX_HOST = "visastep.com.tr";
const CANONICAL_HOST = "www.visastep.com.tr";

/**
 * Cloudflare + Vercel: apex → www (canonical ile uyumlu).
 * NEXT_PUBLIC_SITE_URL https://www.visastep.com.tr olmalı.
 */
export function middleware(request: NextRequest) {
  const host = request.headers.get("host")?.split(":")[0]?.toLowerCase() ?? "";
  if (host === APEX_HOST) {
    const url = request.nextUrl.clone();
    url.protocol = "https:";
    url.host = CANONICAL_HOST;
    return NextResponse.redirect(url, 308);
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|icon|apple-icon|opengraph-image|robots.txt|sitemap.xml).*)",
  ],
};
