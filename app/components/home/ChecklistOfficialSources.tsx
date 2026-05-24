type OfficialSourceLink = {
  label: string;
  href: string;
};

type ChecklistOfficialSourcesProps = {
  title: string;
  links: OfficialSourceLink[];
  disclaimer: string;
  opensInNewTab: string;
};

export function ChecklistOfficialSources({
  title,
  links,
  disclaimer,
  opensInNewTab,
}: ChecklistOfficialSourcesProps) {
  return (
    <div
      id="resmi-kaynaklar"
      className="scroll-mt-20 mt-8 max-w-3xl rounded-lg border border-slate-200/90 bg-white/80 px-4 py-4 dark:border-slate-700 dark:bg-slate-900/60 sm:px-5 sm:py-5"
    >
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">{title}</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${link.label} — ${opensInNewTab}`}
              className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-navy-900 transition hover:border-sky-300 hover:bg-sky-50 hover:text-sky-900 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-sky-700 dark:hover:bg-sky-950/40 dark:hover:text-sky-300"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs leading-relaxed text-slate-500 dark:text-slate-500">{disclaimer}</p>
    </div>
  );
}
