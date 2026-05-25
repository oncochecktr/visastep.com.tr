import { redirect } from "next/navigation";
import { amacFromCategorySlug } from "@/dilekceler/generator";

type Props = { params: Promise<{ slug: string }> };

export default async function DilekceCategoryRedirect({ params }: Props) {
  const { slug } = await params;
  const amac = amacFromCategorySlug(slug);
  if (amac) {
    redirect(`/dilekce-merkezi/olustur?amac=${amac}`);
  }
  redirect("/dilekce-merkezi/olustur");
}
