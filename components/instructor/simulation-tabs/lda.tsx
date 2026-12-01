"use client";

import type {
  SimulationLDACategory,
  SimulationLDAEntry,
  SimulationLDAStatus,
  SimulationTemplate,
} from "@/lib/types/simulation-template";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Trash2 } from "lucide-react";

type LDAProps = {
  simulation: SimulationTemplate;
  onChange: (simulation: SimulationTemplate) => void;
};

const LDA_CATEGORIES: SimulationLDACategory[] = ["Line", "Drain", "Airway"];
const LDA_STATUSES: SimulationLDAStatus[] = ["Active", "Removed"];

export function SimulationLDA({ simulation, onChange }: LDAProps) {
  const ldas = simulation.ldas ?? [];

  function addLDA() {
    const newEntry: SimulationLDAEntry = {
      id: crypto.randomUUID(),
      category: "Line",
      deviceType: "",
      site: "",
      sizeGauge: "",
      insertionDate: "",
      insertionTime: "",
      status: "Active",
      removalDate: "",
      assessmentNotes: "",
    };
    onChange({ ...simulation, ldas: [newEntry, ...ldas] });
  }

  function updateLDA<K extends keyof SimulationLDAEntry>(
    id: string,
    field: K,
    value: SimulationLDAEntry[K],
  ) {
    const updated = ldas.map((entry) =>
      entry.id === id ? { ...entry, [field]: value } : entry,
    );
    onChange({ ...simulation, ldas: updated });
  }

  function deleteLDA(id: string) {
    onChange({
      ...simulation,
      ldas: ldas.filter((entry) => entry.id !== id),
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">
            Lines, Drains, &amp; Airways (LDA)
          </h2>
          <p className="text-sm text-muted-foreground">
            Document IV access, catheters, surgical drains, and airway devices.
          </p>
        </div>
        <Button type="button" onClick={addLDA} variant="outline" size="sm">
          <Plus className="mr-2 h-4 w-4" />
          Add LDA
        </Button>
      </div>

      {ldas.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          No lines, drains, or airways added yet.
        </p>
      ) : (
        <div className="space-y-6">
          {ldas.map((entry) => (
            <div
              key={entry.id}
              className="relative space-y-4 rounded-lg border p-4 shadow-sm"
            >
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Delete LDA"
                className="absolute right-2 top-2 text-muted-foreground hover:text-destructive"
                onClick={() => deleteLDA(entry.id)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>

              <div className="grid gap-4 pr-8 sm:grid-cols-2 lg:grid-cols-4">
                <div className="space-y-2">
                  <Label>Category</Label>
                  <select
                    aria-label="LDA Category"
                    className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    value={entry.category}
                    onChange={(e) =>
                      updateLDA(
                        entry.id,
                        "category",
                        e.target.value as SimulationLDACategory,
                      )
                    }
                  >
                    {LDA_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <Label>Device Type</Label>
                  <Input
                    placeholder="e.g. Peripheral IV, Foley, Nasal Cannula"
                    value={entry.deviceType}
                    onChange={(e) =>
                      updateLDA(entry.id, "deviceType", e.target.value)
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label>Site / Location</Label>
                  <Input
                    placeholder="e.g. Right AC, Left Forearm, Urethral"
                    value={entry.site}
                    onChange={(e) =>
                      updateLDA(entry.id, "site", e.target.value)
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label>Size / Gauge</Label>
                  <Input
                    placeholder="e.g. 18G, 16 Fr, 2 L/min"
                    value={entry.sizeGauge ?? ""}
                    onChange={(e) =>
                      updateLDA(entry.id, "sizeGauge", e.target.value)
                    }
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="space-y-2">
                  <Label>Status</Label>
                  <select
                    aria-label="LDA Status"
                    className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    value={entry.status}
                    onChange={(e) =>
                      updateLDA(
                        entry.id,
                        "status",
                        e.target.value as SimulationLDAStatus,
                      )
                    }
                  >
                    {LDA_STATUSES.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <Label>Insertion Date</Label>
                  <Input
                    type="date"
                    value={entry.insertionDate ?? ""}
                    onChange={(e) =>
                      updateLDA(entry.id, "insertionDate", e.target.value)
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label>Insertion Time</Label>
                  <Input
                    type="time"
                    value={entry.insertionTime ?? ""}
                    onChange={(e) =>
                      updateLDA(entry.id, "insertionTime", e.target.value)
                    }
                  />
                </div>

                {entry.status === "Removed" && (
                  <div className="space-y-2">
                    <Label>Removal Date</Label>
                    <Input
                      type="date"
                      value={entry.removalDate ?? ""}
                      onChange={(e) =>
                        updateLDA(entry.id, "removalDate", e.target.value)
                      }
                    />
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label>Site Assessment &amp; Notes</Label>
                <Textarea
                  placeholder="e.g. Site clean, dry, and intact; no redness, swelling, or tenderness; patent and flushes easily..."
                  className="min-h-[80px]"
                  value={entry.assessmentNotes ?? ""}
                  onChange={(e) =>
                    updateLDA(entry.id, "assessmentNotes", e.target.value)
                  }
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}