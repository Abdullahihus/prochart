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

type NumericIOField = Exclude<keyof SimulationIOEntry, "id" | "date" | "time" | "notes">;

const INTAKE_ROWS: { field: NumericIOField; label: string }[] = [
  { field: "oralIntakeMl", label: "Oral / PO (mL)" },
  { field: "ivIntakeMl", label: "IV Fluids / Meds (mL)" },
  { field: "tubeFeedingMl", label: "Tube Feeding (mL)" },
  { field: "otherIntakeMl", label: "Other Intake (mL)" },
];

const OUTPUT_ROWS: { field: NumericIOField; label: string }[] = [
  { field: "urineOutputMl", label: "Urine (mL)" },
  { field: "emesisMl", label: "Emesis (mL)" },
  { field: "stoolMl", label: "Stool / Liquid (mL)" },
  { field: "drainOutputMl", label: "Drain / Wound (mL)" },
  { field: "otherOutputMl", label: "Other Output (mL)" },
];

function parseMl(value?: string): number {
  if (!value) return 0;
  const parsed = Number.parseFloat(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
}

function sumFields(entry: SimulationIOEntry, fields: NumericIOField[]): number {
  return fields.reduce((sum, field) => sum + parseMl(entry[field]), 0);
}

function formatNet(value: number): string {
  if (value > 0) return `+${value} mL`;
  return `${value} mL`;
}

export function SimulationIO({ simulation, onChange }: IOProps) {
  const [showDates, setShowDates] = useState(false);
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
        time: "08:00",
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

  const intakeFields = INTAKE_ROWS.map((r) => r.field);
  const outputFields = OUTPUT_ROWS.map((r) => r.field);

  const grandIntake = entries.reduce(
    (sum, entry) => sum + sumFields(entry, intakeFields),
    0,
  );
  const grandOutput = entries.reduce(
    (sum, entry) => sum + sumFields(entry, outputFields),
    0,
  );
  const grandNet = grandIntake - grandOutput;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold">Intake &amp; Output (I/O)</h2>
          <p className="text-sm text-muted-foreground">
            Record timed fluid intake and output volumes in mL.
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
            + Add Recording
          </Button>
        </div>
      </div>

      {entries.length === 0 ? (
        <p className="py-8 text-center text-muted-foreground">
          No I/O recorded. Click Add Recording to begin.
        </p>
      ) : (
        <div className="overflow-x-auto rounded-lg border">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-muted/50">
                <th className="min-w-48 border p-3 text-left">Category</th>

                {entries.map((entry) => (
                  <th key={entry.id} className="min-w-40 border p-2">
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

                <th className="min-w-28 border p-3 text-right">Total</th>
              </tr>
            </thead>

            <tbody>
              {/* Intake Section */}
              <tr className="bg-muted/60">
                <th
                  colSpan={entries.length + 2}
                  className="border px-3 py-2 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground"
                >
                  Intake
                </th>
              </tr>

              {INTAKE_ROWS.map((row) => {
                const rowTotal = entries.reduce(
                  (sum, entry) => sum + parseMl(entry[row.field]),
                  0,
                );
                return (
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
                          type="number"
                          min={0}
                          placeholder="0"
                          aria-label={`${row.label} at ${entry.time}`}
                          value={entry[row.field] ?? ""}
                          onChange={(e) =>
                            updateRecording(
                              entry.id,
                              row.field,
                              e.target.value,
                            )
                          }
                        />
                      </td>
                    ))}
                    <td className="border bg-muted/20 p-3 text-right font-medium tabular-nums">
                      {rowTotal} mL
                    </td>
                  </tr>
                );
              })}

              <tr className="bg-muted/40 font-semibold">
                <th scope="row" className="border p-3 text-left">
                  Total Intake
                </th>
                {entries.map((entry) => (
                  <td
                    key={entry.id}
                    className="border p-3 text-right tabular-nums"
                  >
                    {sumFields(entry, intakeFields)} mL
                  </td>
                ))}
                <td className="border p-3 text-right tabular-nums">
                  {grandIntake} mL
                </td>
              </tr>

              {/* Output Section */}
              <tr className="bg-muted/60">
                <th
                  colSpan={entries.length + 2}
                  className="border px-3 py-2 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground"
                >
                  Output
                </th>
              </tr>

              {OUTPUT_ROWS.map((row) => {
                const rowTotal = entries.reduce(
                  (sum, entry) => sum + parseMl(entry[row.field]),
                  0,
                );
                return (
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
                          type="number"
                          min={0}
                          placeholder="0"
                          aria-label={`${row.label} at ${entry.time}`}
                          value={entry[row.field] ?? ""}
                          onChange={(e) =>
                            updateRecording(
                              entry.id,
                              row.field,
                              e.target.value,
                            )
                          }
                        />
                      </td>
                    ))}
                    <td className="border bg-muted/20 p-3 text-right font-medium tabular-nums">
                      {rowTotal} mL
                    </td>
                  </tr>
                );
              })}

              <tr className="bg-muted/40 font-semibold">
                <th scope="row" className="border p-3 text-left">
                  Total Output
                </th>
                {entries.map((entry) => (
                  <td
                    key={entry.id}
                    className="border p-3 text-right tabular-nums"
                  >
                    {sumFields(entry, outputFields)} mL
                  </td>
                ))}
                <td className="border p-3 text-right tabular-nums">
                  {grandOutput} mL
                </td>
              </tr>

              {/* Net Balance */}
              <tr className="bg-muted/60 font-semibold">
                <th scope="row" className="border p-3 text-left">
                  Net Balance
                </th>
                {entries.map((entry) => {
                  const net =
                    sumFields(entry, intakeFields) -
                    sumFields(entry, outputFields);
                  return (
                    <td
                      key={entry.id}
                      className="border p-3 text-right tabular-nums"
                    >
                      {formatNet(net)}
                    </td>
                  );
                })}
                <td className="border p-3 text-right tabular-nums">
                  {formatNet(grandNet)}
                </td>
              </tr>

              {/* Notes */}
              <tr>
                <th
                  scope="row"
                  className="border bg-muted/30 p-3 text-left font-medium"
                >
                  Notes
                </th>
                {entries.map((entry) => (
                  <td key={entry.id} className="border p-2">
                    <Input
                      placeholder="e.g. Dark amber urine"
                      aria-label={`I/O notes at ${entry.time}`}
                      value={entry.notes ?? ""}
                      onChange={(e) =>
                        updateRecording(entry.id, "notes", e.target.value)
                      }
                    />
                  </td>
                ))}
                <td className="border bg-muted/20 p-3 text-right text-muted-foreground">
                  —
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}