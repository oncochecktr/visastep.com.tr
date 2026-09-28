import Link from "next/link";
import type { BlogSection } from "@/lib/blog";

export function BlogSections({ sections }: { sections: BlogSection[] }) {
  return (
    <div className="space-y-5">
      {sections.map((section, index) => {
        const key = `${section.type}-${index}`;
        if (section.type === "paragraph") {
          return (
            <p key={key} className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
              {section.text}
            </p>
          );
        }
        if (section.type === "heading") {
          const Tag = section.level === 2 ? "h2" : "h3";
          return (
            <Tag
              key={key}
              className={
                section.level === 2
                  ? "mt-10 text-xl font-semibold text-navy-900 first:mt-0 dark:text-slate-50"
                  : "mt-8 text-lg font-semibold text-navy-900 dark:text-slate-100"
              }
            >
              {section.text}
            </Tag>
          );
        }
        if (section.type === "links" && section.items?.length) {
          return (
            <ul key={key} className="ml-0 list-none space-y-4">
              {section.items.map((item) => (
                <li
                  key={item.href}
                  className="rounded-xl border border-slate-200/90 bg-slate-50/60 px-4 py-3 dark:border-slate-800 dark:bg-slate-900/40"
                >
                  {item.href.startsWith("/") && !item.href.startsWith("//") ? (
                    <Link
                      href={item.href}
                      className="text-sm font-semibold text-sky-700 underline decoration-sky-600/40 underline-offset-2 hover:text-sky-600 dark:text-sky-400"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-sky-700 underline decoration-sky-600/40 underline-offset-2 hover:text-sky-600 dark:text-sky-400"
                    >
                      {item.label}
                    </a>
                  )}
                  {item.description ? (
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.description}
                    </p>
                  ) : null}
                </li>
              ))}
            </ul>
          );
        }
        if (section.type !== "list" || !section.items?.length) {
          return null;
        }
        const ListTag = section.ordered ? "ol" : "ul";
        return (
          <ListTag
            key={key}
            className={`ml-5 space-y-2 text-base leading-relaxed text-slate-700 dark:text-slate-300 ${
              section.ordered ? "list-decimal" : "list-disc"
            }`}
          >
            {section.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ListTag>
        );
      })}
    </div>
  );
}
