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
