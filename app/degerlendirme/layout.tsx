import { SiteLayout } from "@/app/components/site/SiteLayout";

export default function DegerlendirmeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SiteLayout>
      <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 sm:py-16">{children}</div>
    </SiteLayout>
  );
}
