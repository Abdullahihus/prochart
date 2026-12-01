"use client";

import type {
  SimulationTemplate,
  SimulationMAREntry,
  SimulationMARTimeBlock,
} from "@/lib/types/simulation-template";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Trash2, Plus, Clock } from "lucide-react";

type MARProps = {
  simulation: SimulationTemplate;
  onChange: (simulation: SimulationTemplate) => void;
};

export function SimulationMAR({ simulation, onChange }: MARProps) {
  const marEntries = simulation.mar ?? [];

  function addMAREntry() {
    const newEntry: SimulationMAREntry = {
      id: crypto.randomUUID(),
      order: "",
      routine: "Scheduled",
      timeline: [],
    };
    onChange({ ...simulation, mar: [newEntry, ...marEntries] });
  }

  function updateMAREntry<K extends keyof SimulationMAREntry>(
    id: string,
    field: K,
    value: SimulationMAREntry[K]
  ) {
    const updated = marEntries.map((entry) =>
      entry.id === id ? { ...entry, [field]: value } : entry
    );
    onChange({ ...simulation, mar: updated });
  }

  function deleteMAREntry(id: string) {
    onChange({ ...simulation, mar: marEntries.filter((e) => e.id !== id) });
  }

  // --- Nested Timeline Logic ---
  function addTimeBlock(entryId: string) {
    const entry = marEntries.find((e) => e.id === entryId);
    if (!entry) return;

    const newBlock: SimulationMARTimeBlock = {
      id: crypto.randomUUID(),
      time: "",
      status: "",
    };

    const currentTimeline = entry.timeline || [];
    updateMAREntry(entryId, "timeline", [...currentTimeline, newBlock]);
  }

  function updateTimeBlock(
    entryId: string,
    blockId: string,
    field: keyof SimulationMARTimeBlock,
    value: string
  ) {
    const entry = marEntries.find((e) => e.id === entryId);
    if (!entry) return;

    const currentTimeline = entry.timeline || [];
    const updatedTimeline = currentTimeline.map((block) =>
      block.id === blockId ? { ...block, [field]: value } : block
    );

    updateMAREntry(entryId, "timeline", updatedTimeline);
  }

  function deleteTimeBlock(entryId: string, blockId: string) {
    const entry = marEntries.find((e) => e.id === entryId);
    if (!entry) return;

    const currentTimeline = entry.timeline || [];
    const updatedTimeline = currentTimeline.filter((b) => b.id !== blockId);
    updateMAREntry(entryId, "timeline", updatedTimeline);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Medication Administration Record</h2>
        <Button onClick={addMAREntry} variant="outline" size="sm">
          <Plus className="mr-2 h-4 w-4" />
          Add Medication
        </Button>
      </div>

      {marEntries.length === 0 ? (
        <p className="text-sm text-muted-foreground">No medications added yet.</p>
      ) : (
        <div className="space-y-6">
          {marEntries.map((entry) => {
            // Safely default to an empty array for older database entries
            const timeline = entry.timeline || [];

            return (
              <div
                key={entry.id}
                className="relative space-y-4 rounded-lg border p-4 shadow-sm"
              >
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-2 top-2 text-muted-foreground hover:text-destructive"
                  onClick={() => deleteMAREntry(entry.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>

                <div className="grid gap-4 pr-8 sm:grid-cols-3">
                  <div className="space-y-2 sm:col-span-2">
                        <Label>Medication Order</Label>
                    <Textarea
                      placeholder="e.g. cetirizine (ZyrTEC) tablet 10 mg : Oral : Daily"
                      className="min-h-[40px]"
                      value={entry.order}
                      onChange={(e) => updateMAREntry(entry.id, "order", e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Routine</Label>
                    <select
                      className="flex h-10 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                      value={entry.routine}
                      onChange={(e) =>
                        updateMAREntry(
                          entry.id,
                          "routine",
                          e.target.value as "Scheduled" | "PRN" | "Continuous"
                        )
                      }
                    >
                      <option value="Scheduled">Scheduled</option>
                      <option value="PRN">PRN</option>
                      <option value="Continuous">Continuous</option>
                    </select>
                  </div>
                </div>

                {/* Nested Timeline Builder */}
                <div className="mt-4 space-y-3 rounded-md bg-muted/50 p-4">
                  <div className="flex items-center justify-between">
                    <Label className="text-muted-foreground">Administration Timeline</Label>
                    <Button
                      onClick={() => addTimeBlock(entry.id)}
                      variant="ghost"
                      size="sm"
                      className="h-8 text-xs"
                    >
                      <Clock className="mr-2 h-3 w-3" />
                      Add Time Block
                    </Button>
                  </div>

                  {timeline.length === 0 ? (
                    <p className="text-xs text-muted-foreground">
                      No timeline events added (will appear blank to students).
                    </p>
                  ) : (
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {timeline.map((block) => (
                        <div
                          key={block.id}
                          className="relative flex items-center gap-2 rounded border bg-background p-2 pr-8 shadow-sm"
                        >
                          <div className="flex-1 space-y-1">
                            <Input
                              placeholder="Time (e.g. 0800)"
                              className="h-7 text-xs"
                              value={block.time}
                              onChange={(e) =>
                                updateTimeBlock(entry.id, block.id, "time", e.target.value)
                              }
                            />
                            <Input
                              placeholder="Status (e.g. Given 10mg)"
                              className="h-7 text-xs"
                              value={block.status}
                              onChange={(e) =>
                                updateTimeBlock(entry.id, block.id, "status", e.target.value)
                              }
                            />
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="absolute right-1 top-1 h-6 w-6 text-muted-foreground hover:text-destructive"
                            onClick={() => deleteTimeBlock(entry.id, block.id)}
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}