import { DisclosureGroup, DisclosureItem } from "@/app/components/ui/Disclosure";

type ChecklistContextNoteProps = {
  title: string;
  body: string;
  className?: string;
};

/** Progressive disclosure for checklist intro notes — content unchanged, collapsed by default. */
export function ChecklistContextNote({ title, body, className = "mt-4 max-w-2xl" }: ChecklistContextNoteProps) {
  return (
    <DisclosureGroup className={className}>
      <DisclosureItem summary={title}>{body}</DisclosureItem>
    </DisclosureGroup>
  );
}
