import type { Metadata } from "next";
import { SwitzerlandWorkPermitHub } from "@/app/components/application/SwitzerlandWorkPermitHub";
import { SWITZERLAND_WORK_ROADMAP } from "@/lib/visa-data/work-permit/switzerland/roadmap";
import { buildWorkPermitRoadmapMetadata } from "@/lib/seo/work-permit-roadmap-metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildWorkPermitRoadmapMetadata(
    "isvicre",
    SWITZERLAND_WORK_ROADMAP.title,
    SWITZERLAND_WORK_ROADMAP.subtitle,
  );
}

export default function Page() {
  return <SwitzerlandWorkPermitHub />;
}
