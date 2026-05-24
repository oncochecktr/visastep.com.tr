import { IconCheck } from "@/app/components/home/HomeIcons";

type ChipListProps = {
  items: string[];
  label?: string;
  className?: string;
};

export function ChipList({ items, label, className = "" }: ChipListProps) {
  return (
    <ul className={`flex list-none flex-wrap gap-2 ${className}`} aria-label={label}>
      {items.map((item) => (
        <li key={item}>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white px-3 py-1.5 text-xs font-medium leading-snug text-slate-700 shadow-sm shadow-slate-900/[0.02] dark:border-slate-600/70 dark:bg-slate-900/80 dark:text-slate-300">
            <IconCheck className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}
