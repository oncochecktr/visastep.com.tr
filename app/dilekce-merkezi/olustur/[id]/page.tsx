import { redirect } from "next/navigation";
import { amacFromTemplateId } from "@/dilekceler/generator";

type Props = { params: Promise<{ id: string }> };

export default async function LegacyTemplateRedirect({ params }: Props) {
  const { id } = await params;
  const amac = amacFromTemplateId(id);
  const q = amac ? `?amac=${amac}` : "";
  redirect(`/dilekce-merkezi/olustur${q}`);
}
