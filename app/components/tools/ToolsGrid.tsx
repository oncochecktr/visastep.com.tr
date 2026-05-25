import Link from "next/link";
import type { ToolsCopy } from "@/lib/locales/tools";
import { homeCardClass, homeBtnOutlineClass, homeBtnPrimaryClass } from "@/app/components/home/home-styles";
import { ToolIcon, type ToolIconKey } from "./tool-icons";

type ToolItem = ToolsCopy["items"][number];

function ToolCard({
  item,
  badgeFree,
  badgeSoon,
}: {
  item: ToolItem;
  badgeFree: string;
  badgeSoon: string;
}) {
  const isSoon = item.badge === "soon";
  const badgeLabel = isSoon ? badgeSoon : badgeFree;
  const badgeClass = isSoon
    ? "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400"
    : "bg-sky-50 text-sky-800 dark:bg-sky-950/50 dark:text-sky-300";
  const iconKey = item.icon as ToolIconKey;
  const iconBoxClass = isSoon
    ? "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
    : "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-800 dark:bg-sky-950/50 dark:text-sky-400";

  return (
    <article
      className={`${homeCardClass} flex h-full flex-col ${isSoon ? "opacity-90" : ""}`}
      aria-disabled={isSoon ? true : undefined}
    >
      <div className="flex items-start justify-between gap-3">
        <span className={iconBoxClass} aria-hidden>
          <ToolIcon name={iconKey} className="h-6 w-6" />
        </span>
        <span
          className={`shrink-0 rounded-full px-2.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wide ${badgeClass}`}
        >
          {badgeLabel}
        </span>
      </div>

      <h2 className="mt-4 text-lg font-semibold text-navy-900 dark:text-slate-100">{item.title}</h2>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{item.description}</p>

      {isSoon || !("href" in item) || !item.href ? (
        <span
          className={`${homeBtnOutlineClass} mt-6 w-full cursor-not-allowed opacity-60`}
          aria-disabled="true"
        >
          {item.cta} →
        </span>
      ) : (
        <Link href={item.href} className={`${homeBtnPrimaryClass} mt-6 w-full`}>
          {item.cta} →
        </Link>
      )}
    </article>
  );
}

export function ToolsGrid({ copy }: { copy: ToolsCopy }) {
  return (
    <ul className="mt-10 grid list-none gap-6 sm:grid-cols-2">
      {copy.items.map((item) => (
        <li key={item.title}>
          <ToolCard item={item} badgeFree={copy.badgeFree} badgeSoon={copy.badgeSoon} />
        </li>
      ))}
    </ul>
  );
}
