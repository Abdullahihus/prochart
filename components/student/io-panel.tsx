import type { SimulationIOEntry } from "@/lib/types/simulation-template";
import { EmptyState } from "@/components/student/simulation-chart-shared";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type NumericIOField = Exclude<
  keyof SimulationIOEntry,
  "id" | "date" | "time" | "notes"
>;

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
  return value > 0 ? `+${value} mL` : `${value} mL`;
}

export function IoPanel({ io }: { io?: SimulationIOEntry[] }) {
  if (!io?.length) {
    return <EmptyState label="No intake & output documented" />;
  }

  const intakeFields = INTAKE_ROWS.map((r) => r.field);
  const outputFields = OUTPUT_ROWS.map((r) => r.field);
  const grandIntake = io.reduce((s, e) => s + sumFields(e, intakeFields), 0);
  const grandOutput = io.reduce((s, e) => s + sumFields(e, outputFields), 0);
  const grandNet = grandIntake - grandOutput;

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="min-w-44">Category</TableHead>
          {io.map((entry) => (
            <TableHead key={entry.id} className="text-right tabular-nums">
              {[entry.date, entry.time].filter(Boolean).join(" ") || "—"}
            </TableHead>
          ))}
          <TableHead className="text-right">Total</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow className="bg-muted/50 hover:bg-muted/50">
          <TableCell
            colSpan={io.length + 2}
            className="text-muted-foreground text-xs font-semibold uppercase tracking-wide"
          >
            Intake
          </TableCell>
        </TableRow>
        {INTAKE_ROWS.map((row) => {
          const rowTotal = io.reduce((s, e) => s + parseMl(e[row.field]), 0);
          return (
            <TableRow key={row.field}>
              <TableCell className="font-medium">{row.label}</TableCell>
              {io.map((entry) => (
                <TableCell key={entry.id} className="text-right tabular-nums">
                  {entry[row.field] ? `${entry[row.field]} mL` : "—"}
                </TableCell>
              ))}
              <TableCell className="text-right font-medium tabular-nums">
                {rowTotal} mL
              </TableCell>
            </TableRow>
          );
        })}
        <TableRow className="bg-muted/30 font-semibold">
          <TableCell>Total Intake</TableCell>
          {io.map((entry) => (
            <TableCell key={entry.id} className="text-right tabular-nums">
              {sumFields(entry, intakeFields)} mL
            </TableCell>
          ))}
          <TableCell className="text-right tabular-nums">
            {grandIntake} mL
          </TableCell>
        </TableRow>

        <TableRow className="bg-muted/50 hover:bg-muted/50">
          <TableCell
            colSpan={io.length + 2}
            className="text-muted-foreground text-xs font-semibold uppercase tracking-wide"
          >
            Output
          </TableCell>
        </TableRow>
        {OUTPUT_ROWS.map((row) => {
          const rowTotal = io.reduce((s, e) => s + parseMl(e[row.field]), 0);
          return (
            <TableRow key={row.field}>
              <TableCell className="font-medium">{row.label}</TableCell>
              {io.map((entry) => (
                <TableCell key={entry.id} className="text-right tabular-nums">
                  {entry[row.field] ? `${entry[row.field]} mL` : "—"}
                </TableCell>
              ))}
              <TableCell className="text-right font-medium tabular-nums">
                {rowTotal} mL
              </TableCell>
            </TableRow>
          );
        })}
        <TableRow className="bg-muted/30 font-semibold">
          <TableCell>Total Output</TableCell>
          {io.map((entry) => (
            <TableCell key={entry.id} className="text-right tabular-nums">
              {sumFields(entry, outputFields)} mL
            </TableCell>
          ))}
          <TableCell className="text-right tabular-nums">
            {grandOutput} mL
          </TableCell>
        </TableRow>

        <TableRow className="bg-muted/50 font-semibold">
          <TableCell>Net Balance</TableCell>
          {io.map((entry) => (
            <TableCell key={entry.id} className="text-right tabular-nums">
              {formatNet(
                sumFields(entry, intakeFields) - sumFields(entry, outputFields),
              )}
            </TableCell>
          ))}
          <TableCell className="text-right tabular-nums">
            {formatNet(grandNet)}
          </TableCell>
        </TableRow>

        {io.some((entry) => entry.notes?.trim()) ? (
          <TableRow>
            <TableCell className="font-medium">Notes</TableCell>
            {io.map((entry) => (
              <TableCell
                key={entry.id}
                className="text-right whitespace-pre-wrap"
              >
                {entry.notes || "—"}
              </TableCell>
            ))}
            <TableCell className="text-muted-foreground text-right">
              —
            </TableCell>
          </TableRow>
        ) : null}
      </TableBody>
    </Table>
  );
}