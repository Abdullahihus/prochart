import type { SimulationWoundEntry } from "@/lib/types/simulation-template";
import { Badge } from "@/components/ui/badge";
import {
  DefinitionList,
  EmptyState,
} from "@/components/student/simulation-chart-shared";

function formatDimensions(wound: SimulationWoundEntry): string | undefined {
  const parts = [
    wound.lengthCm ? `L: ${wound.lengthCm} cm` : null,
    wound.widthCm ? `W: ${wound.widthCm} cm` : null,
    wound.depthCm ? `D: ${wound.depthCm} cm` : null,
  ].filter(Boolean);

  return parts.length > 0 ? parts.join(" × ") : undefined;
}

export function WoundsPanel({ wounds }: { wounds?: SimulationWoundEntry[] }) {
  if (!wounds?.length) {
    return <EmptyState label="No wounds documented" />;
  }

  return (
    <div className="space-y-6">
      {wounds.map((wound) => {
        const exudate = [wound.exudateAmount, wound.exudateType]
          .filter(Boolean)
          .join(" — ");

        return (
          <article
            key={wound.id}
            className="space-y-3 border-b border-border pb-4 last:border-0"
          >
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-medium">
                {wound.location
                  ? `${wound.woundType} — ${wound.location}`
                  : wound.woundType}
              </p>
              {wound.stage ? (
                <Badge variant="secondary">{wound.stage}</Badge>
              ) : null}
            </div>
            <DefinitionList
              items={[
                { label: "Onset / Identified", value: wound.onsetDate },
                { label: "Dimensions", value: formatDimensions(wound) },
                { label: "Wound bed / tissue", value: wound.woundBed },
                { label: "Exudate", value: exudate || undefined },
                { label: "Periwound skin", value: wound.periwound },
                { label: "Current dressing", value: wound.dressing },
                { label: "Notes", value: wound.notes },
              ]}
            />
          </article>
        );
      })}
    </div>
  );
}