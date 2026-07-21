import type { Metadata } from "next";
import { AustriaWorkPermitHub } from "@/app/components/application/AustriaWorkPermitHub";
import { AUSTRIA_WORK_ROADMAP } from "@/lib/visa-data/work-permit/austria/roadmap";
import { buildWorkPermitRoadmapMetadata } from "@/lib/seo/work-permit-roadmap-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildWorkPermitRoadmapMetadata(
    "avusturya",
    AUSTRIA_WORK_ROADMAP.title,
    AUSTRIA_WORK_ROADMAP.subtitle,
  );
}

export default function Page() {
  return <AustriaWorkPermitHub />;
}
