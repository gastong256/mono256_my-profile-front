import { TechnicalWorkCard } from "@/components/sections/technical-work-card";
import type { TechnicalWorkEntry } from "@/content/technical-work";

type TechnicalWorkListProps = {
  entries: readonly TechnicalWorkEntry[];
  as?: "h2" | "h3";
};

export function TechnicalWorkList({
  entries,
  as = "h3",
}: TechnicalWorkListProps) {
  return (
    <ol className="border-t border-line">
      {entries.map((entry, index) => (
        <TechnicalWorkCard
          key={entry.slug}
          entry={entry}
          position={index + 1}
          as={as}
        />
      ))}
    </ol>
  );
}
