import type { SimulationLDAEntry } from "@/lib/types/simulation-template";
import { Badge } from "@/components/ui/badge";
import {
  DefinitionList,
  EmptyState,
} from "@/components/student/simulation-chart-shared";

export function LdaPanel({ ldas }: { ldas?: SimulationLDAEntry[] }) {
  if (!ldas?.length) {
    return <EmptyState label="No lines, drains, or airways documented" />;
  }

  return (
    <div className="space-y-6">
      {ldas.map((entry) => {
        const insertedAt = [entry.insertionDate, entry.insertionTime]
          .filter(Boolean)
          .join(" ");

        return (
          <article
            key={entry.id}
            className="space-y-3 border-b border-border pb-4 last:border-0"
          >
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-medium">
                {entry.deviceType || entry.category}
              </p>
              <Badge variant="outline">{entry.category}</Badge>
              <Badge
                variant={entry.status === "Active" ? "default" : "secondary"}
              >
                {entry.status}
              </Badge>
            </div>
            <DefinitionList
              items={[
                { label: "Site / Location", value: entry.site },
                { label: "Size / Gauge", value: entry.sizeGauge },
                { label: "Inserted", value: insertedAt || undefined },
                {
                  label: "Removed",
                  value:
                    entry.status === "Removed" ? entry.removalDate : undefined,
                },
                {
                  label: "Site assessment & notes",
                  value: entry.assessmentNotes,
                },
              ]}
            />
          </article>
        );
      })}
    </div>
  );
}