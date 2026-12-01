"use client";

import { useState } from "react";
import type { SimulationTemplate, SimulationProgressNote } from "@/lib/types/simulation-template";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Trash2, Plus } from "lucide-react";

type ProgressNotesProps = {
  simulation: SimulationTemplate;
  onChange: (simulation: SimulationTemplate) => void;
};

export function SimulationProgressNotes({ simulation, onChange }: ProgressNotesProps) {
  const notes = simulation.progressNotes ?? [];

  function addNote() {
    const newNote: SimulationProgressNote = {
      id: crypto.randomUUID(),
      noteType: "",
      provider: "",
      author: "",
      occurredAt: "",
      content: "",
    };
    onChange({ ...simulation, progressNotes: [newNote, ...notes] });
  }

  function updateNote(id: string, field: keyof SimulationProgressNote, value: string) {
    const updated = notes.map((note) =>
      note.id === id ? { ...note, [field]: value } : note
    );
    onChange({ ...simulation, progressNotes: updated });
  }

  function deleteNote(id: string) {
    onChange({
      ...simulation,
      progressNotes: notes.filter((note) => note.id !== id),
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Progress Notes (Activity Feed)</h2>
        <Button onClick={addNote} variant="outline" size="sm">
          <Plus className="mr-2 h-4 w-4" />
          Add Note
        </Button>
      </div>

      {notes.length === 0 ? (
        <p className="text-sm text-muted-foreground">No progress notes added yet.</p>
      ) : (
        <div className="space-y-6">
          {notes.map((note) => (
            <div key={note.id} className="relative space-y-4 rounded-lg border p-4 shadow-sm">
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-2 top-2 text-muted-foreground hover:text-destructive"
                onClick={() => deleteNote(note.id)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>

              <div className="grid gap-4 pr-8 sm:grid-cols-2 lg:grid-cols-4">
                <div className="space-y-2">
                  <Label>Note Type</Label>
                  <Input
                    placeholder="e.g. Admitting H&P"
                    value={note.noteType ?? ""}
                    onChange={(e) => updateNote(note.id, "noteType", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Provider Role</Label>
                  <Input
                    placeholder="e.g. Cardiology"
                    value={note.provider ?? ""}
                    onChange={(e) => updateNote(note.id, "provider", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Individual Author</Label>
                  <Input
                    placeholder="e.g. Dr. Smith"
                    value={note.author ?? ""}
                    onChange={(e) => updateNote(note.id, "author", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Timestamp</Label>
                  <Input
                    type="datetime-local"
                    value={note.occurredAt ?? ""}
                    onChange={(e) => updateNote(note.id, "occurredAt", e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Note Content</Label>
                <Textarea
                  placeholder="Enter the full progress note..."
                  className="min-h-[100px]"
                  value={note.content ?? ""}
                  onChange={(e) => updateNote(note.id, "content", e.target.value)}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}