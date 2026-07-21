import type { Metadata } from "next";
import { FranceWorkPermitHub } from "@/app/components/application/FranceWorkPermitHub";
import { FRANCE_WORK_ROADMAP } from "@/lib/visa-data/work-permit/france/roadmap";
import { buildWorkPermitRoadmapMetadata } from "@/lib/seo/work-permit-roadmap-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildWorkPermitRoadmapMetadata(
    "fransa",
    FRANCE_WORK_ROADMAP.title,
    FRANCE_WORK_ROADMAP.subtitle,
  );
}

export default function Page() {
  return <FranceWorkPermitHub />;
}
