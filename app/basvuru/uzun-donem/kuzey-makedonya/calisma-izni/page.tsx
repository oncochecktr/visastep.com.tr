import type { Metadata } from "next";
import { NorthMacedoniaWorkPermitHub } from "@/app/components/application/NorthMacedoniaWorkPermitHub";
import { NORTH_MACEDONIA_WORK_ROADMAP } from "@/lib/visa-data/work-permit/north-macedonia/roadmap";
import { buildWorkPermitRoadmapMetadata } from "@/lib/seo/work-permit-roadmap-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildWorkPermitRoadmapMetadata(
    "kuzey-makedonya",
    NORTH_MACEDONIA_WORK_ROADMAP.title,
    NORTH_MACEDONIA_WORK_ROADMAP.subtitle,
  );
}

export default function Page() {
  return <NorthMacedoniaWorkPermitHub />;
}
