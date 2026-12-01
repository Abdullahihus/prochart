import type { SimulationWoundEntry } from "@/lib/types/simulation-template";
import { EmptyState } from "@/components/student/simulation-chart-shared";

export function WoundsPanel({ wounds }: { wounds?: SimulationWoundEntry[] }) {
  const items = (wounds ?? []).filter((entry) => entry.description?.trim());

  if (items.length === 0) {
    return <EmptyState label="No wounds documented" />;
  }

  return (
    <ul className="space-y-3">
      {items.map((entry) => (
        <li
          key={entry.id}
          className="border-b border-border pb-3 text-sm whitespace-pre-wrap last:border-0"
        >
          {entry.description}
        </li>
      ))}
    </ul>
  );
}