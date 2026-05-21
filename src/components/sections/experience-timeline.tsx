import { ExperienceRecord } from "@/components/sections/experience-record";
import type { ExperienceRecordContent } from "@/content/experience";

type ExperienceTimelineProps = {
  records: readonly ExperienceRecordContent[];
};

export function ExperienceTimeline({ records }: ExperienceTimelineProps) {
  return (
    <ol>
      {records.map((record) => (
        <ExperienceRecord
          key={`${record.company}-${record.period}`}
          {...record}
        />
      ))}
    </ol>
  );
}
