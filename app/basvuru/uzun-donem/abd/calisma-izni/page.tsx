import type { Metadata } from "next";
import { UsaWorkPermitHub } from "@/app/components/application/UsaWorkPermitHub";
import { USA_WORK_ROADMAP } from "@/lib/visa-data/work-permit/united-states/roadmap";
import { buildWorkPermitRoadmapMetadata } from "@/lib/seo/work-permit-roadmap-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildWorkPermitRoadmapMetadata("abd", USA_WORK_ROADMAP.title, USA_WORK_ROADMAP.subtitle);
}

export default function Page() {
  return <UsaWorkPermitHub />;
}
