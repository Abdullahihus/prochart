"use client";

import { useState } from "react";
import type {
  SimulationIOEntry,
  SimulationTemplate,
} from "@/lib/types/simulation-template";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type IOProps = {
  simulation: SimulationTemplate;
  onChange: (simulation: SimulationTemplate) => void;
};

type IOField = Exclude<keyof SimulationIOEntry, "id" | "date" | "time">;

const INTAKE_ROWS: { field: IOField; label: string; placeholder: string }[] = [
  { field: "iv", label: "IV", placeholder: "e.g. 500ml, normal saline" },
  { field: "po", label: "PO", placeholder: "e.g. 240ml water" },
  {
    field: "feedingTube",
    label: "Feeding Tube",
    placeholder: "e.g. 150ml formula",
  },
];

const OUTPUT_ROWS: { field: IOField; label: string; placeholder: string }[] = [
  { field: "urine", label: "Urine", placeholder: "e.g. 300ml, clear yellow" },
  { field: "emesis", label: "Emesis", placeholder: "e.g. 100ml" },
  {
    field: "bowelMovement",
    label: "Bowel Movement",
    placeholder: "e.g. 1 formed stool",
  },
  {
    field: "drains",
    label: "Drains",
    placeholder: "e.g. 50ml, serosanguineous",
  },
];

export function SimulationIO({ simulation, onChange }: IOProps) {
  const [showDates, setShowDates] = useState(() =>
  (simulation.io ?? []).some((entry) => Boolean(entry.date)),
);
  const entries = simulation.io ?? [];

  function updateEntries(next: SimulationIOEntry[]) {
    onChange({ ...simulation, io: next });
  }

  function addRecording() {
    updateEntries([
      ...entries,
      {
        id: crypto.randomUUID(),
        date: "",
        time: "06:00",
      },
    ]);
  }

  function updateRecording(
    id: string,
    field: Exclude<keyof SimulationIOEntry, "id">,
    value: string,
  ) {
    updateEntries(
      entries.map((entry) =>
        entry.id === id ? { ...entry, [field]: value } : entry,
      ),
    );
  }

  function removeRecording(id: string) {
    updateEntries(entries.filter((entry) => entry.id !== id));
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold">Intake &amp; Output (I/O)</h2>
          <p className="text-sm text-muted-foreground">
            Record timed intake and output entries. Each cell accepts free text
            (e.g. &ldquo;500ml, normal saline&rdquo;).
          </p>
        </div>

        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={showDates}
              onChange={(e) => setShowDates(e.target.checked)}
            />
            Show Dates
          </label>

          <Button type="button" onClick={addRecording}>
            + Add Time
          </Button>
        </div>
      </div>

      {entries.length === 0 ? (
        <p className="py-8 text-center text-muted-foreground">
          No I/O recorded. Click Add Time to begin.
        </p>
      ) : (
        <div className="overflow-x-auto rounded-lg border">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-muted/50">
                <th className="min-w-44 border p-3 text-left">Category</th>

                {entries.map((entry) => (
                  <th key={entry.id} className="min-w-52 border p-2">
                    <div className="space-y-2">
                      {showDates && (
                        <Input
                          type="date"
                          aria-label="Recording date"
                          value={entry.date ?? ""}
                          onChange={(e) =>
                            updateRecording(entry.id, "date", e.target.value)
                          }
                        />
                      )}

                      <Input
                        type="time"
                        aria-label="Recording time"
                        value={entry.time}
                        onChange={(e) =>
                          updateRecording(entry.id, "time", e.target.value)
                        }
                      />

                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="text-red-600"
                        onClick={() => removeRecording(entry.id)}
                      >
                        Remove
                      </Button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              <tr className="bg-muted/60">
                <th
                  colSpan={entries.length + 1}
                  className="border px-3 py-2 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground"
                >
                  Intake
                </th>
              </tr>

              {INTAKE_ROWS.map((row) => (
                <tr key={row.field}>
                  <th
                    scope="row"
                    className="border bg-muted/30 p-3 text-left font-medium"
                  >
                    {row.label}
                  </th>
                  {entries.map((entry) => (
                    <td key={entry.id} className="border p-2">
                      <Input
                        type="text"
                        placeholder={row.placeholder}
                        aria-label={`${row.label} at ${entry.time}`}
                        value={entry[row.field] ?? ""}
                        onChange={(e) =>
                          updateRecording(entry.id, row.field, e.target.value)
                        }
                      />
                    </td>
                  ))}
                </tr>
              ))}

              <tr className="bg-muted/60">
                <th
                  colSpan={entries.length + 1}
                  className="border px-3 py-2 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground"
                >
                  Output
                </th>
              </tr>

              {OUTPUT_ROWS.map((row) => (
                <tr key={row.field}>
                  <th
                    scope="row"
                    className="border bg-muted/30 p-3 text-left font-medium"
                  >
                    {row.label}
                  </th>
                  {entries.map((entry) => (
                    <td key={entry.id} className="border p-2">
                      <Input
                        type="text"
                        placeholder={row.placeholder}
                        aria-label={`${row.label} at ${entry.time}`}
                        value={entry[row.field] ?? ""}
                        onChange={(e) =>
                          updateRecording(entry.id, row.field, e.target.value)
                        }
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}