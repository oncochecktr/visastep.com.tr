"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { resolveFormFlow } from "@/lib/application-form/flow";
import { BasvuruHub } from "./BasvuruHub";

/** Eski `/basvuru?amac=…` linklerini doğru forma yönlendirir. */
export function BasvuruLegacyRedirect() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const amac = searchParams.get("amac");
  const flow = resolveFormFlow(amac);

  useEffect(() => {
    if (flow === "us") {
      const qs = searchParams.toString();
      router.replace(qs ? `/basvuru/abd?${qs}` : "/basvuru/abd");
      return;
    }
    if (flow === "schengen") {
      const qs = searchParams.toString();
      router.replace(qs ? `/basvuru/schengen?${qs}` : "/basvuru/schengen");
    }
  }, [flow, router, searchParams]);

  if (flow === "us" || flow === "schengen") {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center text-slate-500">…</div>
    );
  }

  return <BasvuruHub />;
}
