"use client";

import type {
  SimulationTemplate,
  SimulationWoundEntry,
  SimulationWoundType,
} from "@/lib/types/simulation-template";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Trash2 } from "lucide-react";

type WoundsProps = {
  simulation: SimulationTemplate;
  onChange: (simulation: SimulationTemplate) => void;
};

const WOUND_TYPES: SimulationWoundType[] = [
  "Pressure Injury",
  "Surgical",
  "Traumatic",
  "Venous/Arterial",
  "Diabetic",
  "Skin Tear",
  "Other",
];

const WOUND_STAGES = [
  "Stage 1",
  "Stage 2",
  "Stage 3",
  "Stage 4",
  "Unstageable",
  "Deep Tissue Injury",
  "N/A",
];

const EXUDATE_AMOUNTS = ["None", "Scant", "Small", "Moderate", "Large"];

const EXUDATE_TYPES = [
  "None",
  "Serous",
  "Serosanguineous",
  "Sanguineous",
  "Purulent",
];

export function SimulationWounds({ simulation, onChange }: WoundsProps) {
  const wounds = simulation.wounds ?? [];

  function addWound() {
    const newEntry: SimulationWoundEntry = {
      id: crypto.randomUUID(),
      woundType: "Pressure Injury",
      location: "",
      stage: "",
      onsetDate: "",
      lengthCm: "",
      widthCm: "",
      depthCm: "",
      woundBed: "",
      exudateAmount: "",
      exudateType: "",
      periwound: "",
      dressing: "",
      notes: "",
    };
    onChange({ ...simulation, wounds: [newEntry, ...wounds] });
  }

  function updateWound<K extends keyof SimulationWoundEntry>(
    id: string,
    field: K,
    value: SimulationWoundEntry[K],
  ) {
    const updated = wounds.map((entry) =>
      entry.id === id ? { ...entry, [field]: value } : entry,
    );
    onChange({ ...simulation, wounds: updated });
  }

  function deleteWound(id: string) {
    onChange({
      ...simulation,
      wounds: wounds.filter((entry) => entry.id !== id),
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">Wounds</h2>
          <p className="text-sm text-muted-foreground">
            Document pressure injuries, incisions, or other skin integrity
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
        <div className="space-y-6">
          {wounds.map((wound) => (
            <div
              key={wound.id}
              className="relative space-y-4 rounded-lg border p-4 shadow-sm"
            >
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Delete wound"
                className="absolute right-2 top-2 text-muted-foreground hover:text-destructive"
                onClick={() => deleteWound(wound.id)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>

              <div className="grid gap-4 pr-8 sm:grid-cols-2 lg:grid-cols-4">
                <div className="space-y-2">
                  <Label>Wound Type</Label>
                  <select
                    aria-label="Wound Type"
                    className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    value={wound.woundType}
                    onChange={(e) =>
                      updateWound(
                        wound.id,
                        "woundType",
                        e.target.value as SimulationWoundType,
                      )
                    }
                  >
                    {WOUND_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <Label>Location</Label>
                  <Input
                    placeholder="e.g. Sacrum, Left Femoral Site"
                    value={wound.location}
                    onChange={(e) =>
                      updateWound(wound.id, "location", e.target.value)
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label>Stage / Classification</Label>
                  <select
                    aria-label="Wound Stage"
                    className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    value={wound.stage ?? ""}
                    onChange={(e) =>
                      updateWound(wound.id, "stage", e.target.value)
                    }
                  >
                    <option value="">Select...</option>
                    {WOUND_STAGES.map((stage) => (
                      <option key={stage} value={stage}>
                        {stage}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <Label>Onset / Identified Date</Label>
                  <Input
                    type="date"
                    value={wound.onsetDate ?? ""}
                    onChange={(e) =>
                      updateWound(wound.id, "onsetDate", e.target.value)
                    }
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-2">
                  <Label>Length (cm)</Label>
                  <Input
                    type="number"
                    min={0}
                    step="0.1"
                    placeholder="0.0"
                    value={wound.lengthCm ?? ""}
                    onChange={(e) =>
                      updateWound(wound.id, "lengthCm", e.target.value)
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label>Width (cm)</Label>
                  <Input
                    type="number"
                    min={0}
                    step="0.1"
                    placeholder="0.0"
                    value={wound.widthCm ?? ""}
                    onChange={(e) =>
                      updateWound(wound.id, "widthCm", e.target.value)
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label>Depth (cm)</Label>
                  <Input
                    type="number"
                    min={0}
                    step="0.1"
                    placeholder="0.0"
                    value={wound.depthCm ?? ""}
                    onChange={(e) =>
                      updateWound(wound.id, "depthCm", e.target.value)
                    }
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="space-y-2">
                  <Label>Wound Bed / Tissue</Label>
                  <Input
                    placeholder="e.g. Non-blanchable erythema, Granulation"
                    value={wound.woundBed ?? ""}
                    onChange={(e) =>
                      updateWound(wound.id, "woundBed", e.target.value)
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label>Exudate Amount</Label>
                  <select
                    aria-label="Exudate Amount"
                    className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    value={wound.exudateAmount ?? ""}
                    onChange={(e) =>
                      updateWound(wound.id, "exudateAmount", e.target.value)
                    }
                  >
                    <option value="">Select...</option>
                    {EXUDATE_AMOUNTS.map((amt) => (
                      <option key={amt} value={amt}>
                        {amt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <Label>Exudate Type</Label>
                  <select
                    aria-label="Exudate Type"
                    className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    value={wound.exudateType ?? ""}
                    onChange={(e) =>
                      updateWound(wound.id, "exudateType", e.target.value)
                    }
                  >
                    <option value="">Select...</option>
                    {EXUDATE_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <Label>Periwound Skin</Label>
                  <Input
                    placeholder="e.g. Intact, Erythema, Macerated"
                    value={wound.periwound ?? ""}
                    onChange={(e) =>
                      updateWound(wound.id, "periwound", e.target.value)
                    }
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Current Dressing / Treatment</Label>
                <Input
                  placeholder="e.g. Foam border dressing, Transparent film, Open to air"
                  value={wound.dressing ?? ""}
                  onChange={(e) =>
                    updateWound(wound.id, "dressing", e.target.value)
                  }
                />
              </div>

              <div className="space-y-2">
                <Label>Additional Notes</Label>
                <Textarea
                  placeholder="Odor, undermining/tunneling, pain with dressing change, offloading plan..."
                  className="min-h-[80px]"
                  value={wound.notes ?? ""}
                  onChange={(e) =>
                    updateWound(wound.id, "notes", e.target.value)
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