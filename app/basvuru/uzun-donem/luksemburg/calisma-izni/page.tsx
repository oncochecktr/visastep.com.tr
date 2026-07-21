import type { Metadata } from "next";
import { LuxembourgWorkPermitHub } from "@/app/components/application/LuxembourgWorkPermitHub";
import { LUXEMBOURG_WORK_ROADMAP } from "@/lib/visa-data/work-permit/luxembourg/roadmap";
import { buildWorkPermitRoadmapMetadata } from "@/lib/seo/work-permit-roadmap-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildWorkPermitRoadmapMetadata(
    "luksemburg",
    LUXEMBOURG_WORK_ROADMAP.title,
    LUXEMBOURG_WORK_ROADMAP.subtitle,
  );
}

export default function Page() {
  return <LuxembourgWorkPermitHub />;
}
