import { IconCheck } from "./HomeIcons";

export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5">
          <IconCheck className="text-navy-900 dark:text-sky-400" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
