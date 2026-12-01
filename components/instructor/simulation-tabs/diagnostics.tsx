"use client";

import type {
  SimulationTemplate,
  SimulationDiagnostic,
  SimulationDiagnosticCategory,
} from "@/lib/types/simulation-template";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Trash2, Plus } from "lucide-react";

type DiagnosticsProps = {
  simulation: SimulationTemplate;
  onChange: (simulation: SimulationTemplate) => void;
};

const DIAGNOSTIC_CATEGORIES: SimulationDiagnosticCategory[] = [
  "Lab",
  "Procedure",
  "Imaging",
];

export function SimulationDiagnostics({
  simulation,
  onChange,
}: DiagnosticsProps) {
  const diagnostics = simulation.diagnostics ?? [];

  function addDiagnostic() {
    const newDiagnostic: SimulationDiagnostic = {
      id: crypto.randomUUID(),
      category: "Lab",
      title: "",
      content: "",
    };
    onChange({ ...simulation, diagnostics: [newDiagnostic, ...diagnostics] });
  }

  function updateDiagnostic<K extends keyof SimulationDiagnostic>(
    id: string,
    field: K,
    value: SimulationDiagnostic[K]
  ) {
    const updated = diagnostics.map((d) =>
      d.id === id ? { ...d, [field]: value } : d
    );
    onChange({ ...simulation, diagnostics: updated });
  }

  function deleteDiagnostic(id: string) {
    onChange({
      ...simulation,
      diagnostics: diagnostics.filter((d) => d.id !== id),
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Diagnostics</h2>
        <Button onClick={addDiagnostic} variant="outline" size="sm">
          <Plus className="mr-2 h-4 w-4" />
          Add Diagnostic
        </Button>
      </div>

      {diagnostics.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          No diagnostics added yet.
        </p>
      ) : (
        <div className="space-y-6">
          {diagnostics.map((diagnostic) => (
            <div
              key={diagnostic.id}
              className="relative space-y-4 rounded-lg border p-4 shadow-sm"
            >
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-2 top-2 text-muted-foreground hover:text-destructive"
                onClick={() => deleteDiagnostic(diagnostic.id)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>

              <div className="grid gap-4 pr-8 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>Category</Label>
                  <select
                    className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    value={diagnostic.category}
                    onChange={(e) =>
                      updateDiagnostic(
                        diagnostic.id,
                        "category",
                        e.target.value as SimulationDiagnosticCategory
                      )
                    }
                  >
                    {DIAGNOSTIC_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <Label>Title / Test Name</Label>
                  <Input
                    placeholder="e.g. Complete Blood Count (CBC)"
                    value={diagnostic.title}
                    onChange={(e) =>
                      updateDiagnostic(diagnostic.id, "title", e.target.value)
                    }
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Results / Report Content</Label>
                <Textarea
                  placeholder="Enter the lab values, imaging impression, or procedure notes..."
                  className="min-h-[120px]"
                  value={diagnostic.content}
                  onChange={(e) =>
                    updateDiagnostic(diagnostic.id, "content", e.target.value)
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