import { TechnicalWorkCard } from "@/components/sections/technical-work-card";
import type { TechnicalWorkEntry } from "@/content/technical-work";

type TechnicalWorkListProps = {
  entries: readonly TechnicalWorkEntry[];
};

export function TechnicalWorkList({ entries }: TechnicalWorkListProps) {
  return (
    <ol>
      {entries.map((entry) => (
        <TechnicalWorkCard key={entry.index} {...entry} />
      ))}
    </ol>
  );
}
