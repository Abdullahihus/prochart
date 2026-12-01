"use client";

import type {
  SimulationTemplate,
  SimulationWoundEntry,
} from "@/lib/types/simulation-template";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Trash2 } from "lucide-react";

type WoundsProps = {
  simulation: SimulationTemplate;
  onChange: (simulation: SimulationTemplate) => void;
};

export function SimulationWounds({ simulation, onChange }: WoundsProps) {
  const wounds = simulation.wounds ?? [];

  function addWound() {
    const newEntry: SimulationWoundEntry = {
      id: crypto.randomUUID(),
      description: "",
    };
    onChange({ ...simulation, wounds: [...wounds, newEntry] });
  }

  function updateWound(id: string, description: string) {
    onChange({
      ...simulation,
      wounds: wounds.map((entry) =>
        entry.id === id ? { ...entry, description } : entry,
      ),
    });
  }

  function deleteWound(id: string) {
    onChange({
      ...simulation,
      wounds: wounds.filter((entry) => entry.id !== id),
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold">Wounds</h2>
          <p className="text-sm text-muted-foreground">
            Add one or more free-text items describing wounds or skin integrity
            findings.
          </p>
        </div>
        <Button type="button" onClick={addWound} variant="outline" size="sm">
          <Plus className="mr-2 h-4 w-4" />
          Add Wound
        </Button>
      </div>

      {wounds.length === 0 ? (
        <p className="text-sm text-muted-foreground">No wounds added yet.</p>
      ) : (
        <div className="space-y-3">
          {wounds.map((entry, index) => (
            <div
              key={entry.id}
              className="flex items-start gap-2 rounded-lg border p-3 shadow-sm"
            >
              <Textarea
                aria-label={`Wound item ${index + 1}`}
                placeholder="e.g. Stage 2 pressure injury on sacrum, 2x3 cm, foam border dressing intact"
                className="min-h-[64px] flex-1"
                value={entry.description ?? ""}
                onChange={(e) => updateWound(entry.id, e.target.value)}
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label={`Delete wound item ${index + 1}`}
                className="shrink-0 text-muted-foreground hover:text-destructive"
                onClick={() => deleteWound(entry.id)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}