import type { Metadata } from "next";
import { GermanyWorkPermitHub } from "@/app/components/application/GermanyWorkPermitHub";
import { GERMANY_WORK_ROADMAP } from "@/lib/visa-data/work-permit/germany/roadmap";
import { buildWorkPermitRoadmapMetadata } from "@/lib/seo/work-permit-roadmap-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildWorkPermitRoadmapMetadata(
    "almanya",
    GERMANY_WORK_ROADMAP.title,
    GERMANY_WORK_ROADMAP.subtitle,
  );
}

export default function Page() {
  return <GermanyWorkPermitHub />;
}
