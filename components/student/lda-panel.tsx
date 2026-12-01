import type { SimulationLDAEntry } from "@/lib/types/simulation-template";
import { EmptyState } from "@/components/student/simulation-chart-shared";

export function LdaPanel({ ldas }: { ldas?: SimulationLDAEntry[] }) {
  const items = (ldas ?? []).filter((entry) => entry.description?.trim());

  if (items.length === 0) {
    return <EmptyState label="No lines, drains, or access documented" />;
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