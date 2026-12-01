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

type IOField = Exclude<keyof SimulationIOEntry, "id" | "date" | "time">;

const INTAKE_ROWS: { field: IOField; label: string }[] = [
  { field: "iv", label: "IV" },
  { field: "po", label: "PO" },
  { field: "feedingTube", label: "Feeding Tube" },
];

const OUTPUT_ROWS: { field: IOField; label: string }[] = [
  { field: "urine", label: "Urine" },
  { field: "emesis", label: "Emesis" },
  { field: "bowelMovement", label: "Bowel Movement" },
  { field: "drains", label: "Drains" },
];

export function IoPanel({ io }: { io?: SimulationIOEntry[] }) {
  if (!io?.length) {
    return <EmptyState label="No intake & output documented" />;
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="min-w-44">Category</TableHead>
          {io.map((entry) => (
            <TableHead key={entry.id} className="min-w-40 tabular-nums">
              {[entry.date, entry.time].filter(Boolean).join(" ") || "—"}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow className="bg-muted/50 hover:bg-muted/50">
          <TableCell
            colSpan={io.length + 1}
            className="text-muted-foreground text-xs font-semibold uppercase tracking-wide"
          >
            Intake
          </TableCell>
        </TableRow>
        {INTAKE_ROWS.map((row) => (
          <TableRow key={row.field}>
            <TableCell className="font-medium">{row.label}</TableCell>
            {io.map((entry) => (
              <TableCell key={entry.id} className="whitespace-pre-wrap">
                {entry[row.field]?.trim() || "—"}
              </TableCell>
            ))}
          </TableRow>
        ))}

        <TableRow className="bg-muted/50 hover:bg-muted/50">
          <TableCell
            colSpan={io.length + 1}
            className="text-muted-foreground text-xs font-semibold uppercase tracking-wide"
          >
            Output
          </TableCell>
        </TableRow>
        {OUTPUT_ROWS.map((row) => (
          <TableRow key={row.field}>
            <TableCell className="font-medium">{row.label}</TableCell>
            {io.map((entry) => (
              <TableCell key={entry.id} className="whitespace-pre-wrap">
                {entry[row.field]?.trim() || "—"}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}