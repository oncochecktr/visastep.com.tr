import Link from "next/link";

const LINKS = [
  { href: "/dashboard", label: "Özet" },
  { href: "/dashboard/randevu", label: "Randevu notu" },
  { href: "/dashboard/seo", label: "SEO & sitemap" },
  { href: "/dashboard/perf", label: "Performans" },
] as const;

export function DashboardNav({ active }: { active: (typeof LINKS)[number]["href"] }) {
  return (
    <nav className="mt-4 flex flex-wrap gap-2" aria-label="Dashboard">
      {LINKS.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={[
            "rounded-full px-3 py-1.5 text-xs font-semibold transition",
            active === item.href
              ? "bg-navy-900 text-white dark:bg-sky-600"
              : "border border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200",
          ].join(" ")}
          aria-current={active === item.href ? "page" : undefined}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
