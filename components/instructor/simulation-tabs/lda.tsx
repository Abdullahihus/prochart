"use client";

import type {
  SimulationLDAEntry,
  SimulationTemplate,
} from "@/lib/types/simulation-template";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Trash2 } from "lucide-react";

type LDAProps = {
  simulation: SimulationTemplate;
  onChange: (simulation: SimulationTemplate) => void;
};

export function SimulationLDA({ simulation, onChange }: LDAProps) {
  const ldas = simulation.ldas ?? [];

  function addLDA() {
    const newEntry: SimulationLDAEntry = {
      id: crypto.randomUUID(),
      description: "",
    };
    onChange({ ...simulation, ldas: [...ldas, newEntry] });
  }

  function updateLDA(id: string, description: string) {
    onChange({
      ...simulation,
      ldas: ldas.map((entry) =>
        entry.id === id ? { ...entry, description } : entry,
      ),
    });
  }

  function deleteLDA(id: string) {
    onChange({
      ...simulation,
      ldas: ldas.filter((entry) => entry.id !== id),
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold">
            Lines, Drains, and Access (LDA)
          </h2>
          <p className="text-sm text-muted-foreground">
            Add one or more free-text items describing IVs, drains, or access
            sites.
          </p>
        </div>
        <Button type="button" onClick={addLDA} variant="outline" size="sm">
          <Plus className="mr-2 h-4 w-4" />
          Add LDA
        </Button>
      </div>

      {ldas.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          No lines, drains, or access items added yet.
        </p>
      ) : (
        <div className="space-y-3">
          {ldas.map((entry, index) => (
            <div
              key={entry.id}
              className="flex items-start gap-2 rounded-lg border p-3 shadow-sm"
            >
              <Textarea
                aria-label={`LDA item ${index + 1}`}
                placeholder='e.g. Peripheral IV 04/21/26 Right Arm'
                className="min-h-[64px] flex-1"
                value={entry.description ?? ""}
                onChange={(e) => updateLDA(entry.id, e.target.value)}
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label={`Delete LDA item ${index + 1}`}
                className="shrink-0 text-muted-foreground hover:text-destructive"
                onClick={() => deleteLDA(entry.id)}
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