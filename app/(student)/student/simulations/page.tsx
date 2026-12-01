import Link from "next/link";
import { getPublishedSimulations } from "@/lib/actions/simulations";
import { StudentPageHeader } from "@/components/student/student-page-header";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default async function StudentSimulationsPage() {
  const simulations = await getPublishedSimulations();

  return (
    <div className="space-y-6">
      <StudentPageHeader
        title="Simulations"
        description="Open a case-study EHR simulation to review the chart and scenario materials."
        backHref="/student"
        backLabel="Back to student area"
      />

      {simulations.length === 0 && (
        <p className="text-muted-foreground">
          No published simulations available.
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {simulations.map((sim) => (
          <Card key={sim.id} className="h-full">
            <CardHeader className="flex-1">
              <CardTitle className="text-base">
                {sim.title}
              </CardTitle>

              {sim.description ? (
                <CardDescription>
                  {sim.description}
                </CardDescription>
              ) : null}
            </CardHeader>

            <CardContent className="mt-auto">
              <Button asChild size="sm">
                <Link href={`/student/simulations/${sim.id}`}>
                  Open simulation
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}