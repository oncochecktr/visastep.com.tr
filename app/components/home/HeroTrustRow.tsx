import { ChipList } from "@/app/components/ui/ChipList";
import { DisclosureGroup, DisclosureItem } from "@/app/components/ui/Disclosure";

type HeroTrustRowProps = {
  badges: string[];
  badgesLabel: string;
  freshNote: {
    label: string;
    body: string;
  };
};

export function HeroTrustRow({ badges, badgesLabel, freshNote }: HeroTrustRowProps) {
  return (
    <div className="mt-10 border-t border-slate-200/80 pt-8 dark:border-slate-700/80">
      <ChipList items={badges} label={badgesLabel} />

      <DisclosureGroup className="mt-6 max-w-2xl">
        <DisclosureItem summary={freshNote.label}>{freshNote.body}</DisclosureItem>
      </DisclosureGroup>
    </div>
  );
}
