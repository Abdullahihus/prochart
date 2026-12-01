"use client";

import type {
  SimulationAssessmentEntry,
  SimulationAssessmentStatus,
  SimulationAssessmentSystem,
  SimulationTemplate,
} from "@/lib/types/simulation-template";
import { BUILTIN_ASSESSMENT_CATALOG } from "@/lib/assessments/constants";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Trash2 } from "lucide-react";

type AssessmentProps = {
  simulation: SimulationTemplate;
  onChange: (simulation: SimulationTemplate) => void;
};

const ASSESSMENT_SYSTEMS: SimulationAssessmentSystem[] = [
  "Neuro",
  "NeuroVascular/Musculoskeletal",
  "HEENT",
  "Respiratory",
  "Cardiac",
  "GI",
  "Urinary Symptoms",
  "Skin",
  "Behavioral",
  "Pain",
  "Other",
];

const STATUS_OPTIONS: SimulationAssessmentStatus[] = ["WDL", "Exception"];

export function SimulationAssessment({
  simulation,
  onChange,
}: AssessmentProps) {
  const linkedAssessments = simulation.linkedAssessments ?? [];
  const assessments = simulation.assessments ?? [];

  function toggleLinkedAssessment(
    templateId: string,
    title: string,
    checked: boolean,
  ) {
    const next = checked
      ? linkedAssessments.some((a) => a.templateId === templateId)
        ? linkedAssessments
        : [...linkedAssessments, { templateId, title }]
      : linkedAssessments.filter((a) => a.templateId !== templateId);

    onChange({ ...simulation, linkedAssessments: next });
  }

  function addAssessment() {
    const newEntry: SimulationAssessmentEntry = {
      id: crypto.randomUUID(),
      system: "Neuro",
      status: "WDL",
      date: "",
      time: "",
      findings: "",
    };
    onChange({ ...simulation, assessments: [newEntry, ...assessments] });
  }

  function updateAssessment<K extends keyof SimulationAssessmentEntry>(
    id: string,
    field: K,
    value: SimulationAssessmentEntry[K],
  ) {
    const updated = assessments.map((entry) =>
      entry.id === id ? { ...entry, [field]: value } : entry,
    );
    onChange({ ...simulation, assessments: updated });
  }

  function deleteAssessment(id: string) {
    onChange({
      ...simulation,
      assessments: assessments.filter((entry) => entry.id !== id),
    });
  }

  return (
    <div className="space-y-8">
      {/* Assigned interactive flowsheets */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold">Assigned Student Assessments</h2>
          <p className="text-sm text-muted-foreground">
            Select which interactive assessment flowsheets students can complete
            during this simulation.
          </p>
        </div>

        <div className="space-y-3 rounded-lg border p-4">
          {BUILTIN_ASSESSMENT_CATALOG.map((item) => {
            const checked = linkedAssessments.some(
              (a) => a.templateId === item.templateId,
            );
            const checkboxId = `linked-assessment-${item.templateId}`;

            return (
              <div key={item.templateId} className="flex items-center gap-3">
                <Checkbox
                  id={checkboxId}
                  checked={checked}
                  onCheckedChange={(value) =>
                    toggleLinkedAssessment(
                      item.templateId,
                      item.title,
                      value === true,
                    )
                  }
                />
                <Label htmlFor={checkboxId} className="font-normal">
                  {item.title}
                </Label>
              </div>
            );
          })}
        </div>
      </section>

      {/* Pre-charted / baseline findings */}
      <section className="space-y-4 border-t pt-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">
              Baseline / Prior Nursing Assessments
            </h2>
            <p className="text-sm text-muted-foreground">
              Document existing body-system findings already charted before the
              student begins.
            </p>
          </div>
          <Button
            type="button"
            onClick={addAssessment}
            variant="outline"
            size="sm"
          >
            <Plus className="mr-2 h-4 w-4" />
            Add Assessment
          </Button>
        </div>

        {assessments.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No baseline assessments added yet.
          </p>
        ) : (
          <div className="space-y-4">
            {assessments.map((entry) => (
              <div
                key={entry.id}
                className="relative space-y-4 rounded-lg border p-4 shadow-sm"
              >
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label="Delete assessment"
                  className="absolute right-2 top-2 text-muted-foreground hover:text-destructive"
                  onClick={() => deleteAssessment(entry.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>

                <div className="grid gap-4 pr-8 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="space-y-2">
                    <Label>Body System</Label>
                    <select
                      aria-label="Body System"
                      className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                      value={entry.system}
                      onChange={(e) =>
                        updateAssessment(
                          entry.id,
                          "system",
                          e.target.value as SimulationAssessmentSystem,
                        )
                      }
                    >
                      {ASSESSMENT_SYSTEMS.map((sys) => (
                        <option key={sys} value={sys}>
                          {sys}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <Label>Status</Label>
                    <select
                      aria-label="Assessment Status"
                      className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                      value={entry.status}
                      onChange={(e) =>
                        updateAssessment(
                          entry.id,
                          "status",
                          e.target.value as SimulationAssessmentStatus,
                        )
                      }
                    >
                      {STATUS_OPTIONS.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <Label>Date</Label>
                    <Input
                      type="date"
                      value={entry.date ?? ""}
                      onChange={(e) =>
                        updateAssessment(entry.id, "date", e.target.value)
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Time</Label>
                    <Input
                      type="time"
                      value={entry.time ?? ""}
                      onChange={(e) =>
                        updateAssessment(entry.id, "time", e.target.value)
                      }
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Findings / Notes</Label>
                  <Textarea
                    placeholder="e.g. Alert and oriented x3, or coarse crackles bilaterally..."
                    className="min-h-[80px]"
                    value={entry.findings}
                    onChange={(e) =>
                      updateAssessment(entry.id, "findings", e.target.value)
                    }
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}