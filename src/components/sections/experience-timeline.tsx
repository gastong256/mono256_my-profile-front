import { ExperienceRecord } from "@/components/sections/experience-record";
import type { ExperienceRecordContent } from "@/content/experience";

type ExperienceTimelineProps = {
  records: readonly ExperienceRecordContent[];
  compact?: boolean;
};

export function ExperienceTimeline({
  records,
  compact = false,
}: ExperienceTimelineProps) {
  return (
    <ol>
      {records.map((record) => (
        <ExperienceRecord
          key={`${record.company}-${record.period}`}
          compact={compact}
          {...record}
        />
      ))}
    </ol>
  );
}
