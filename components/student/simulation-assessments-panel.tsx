"use client";

import { useEffect, useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AssessmentRunner } from "@/components/student/assessment-runner";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  buildSimulationTabHref,
  parseAssessmentTab,
} from "@/lib/simulations/tab-params";
import type { AssessmentTemplate } from "@/lib/types/assessment-template";
import type { SimulationAssessmentEntry as BaselineAssessmentEntry } from "@/lib/types/simulation-template";

export type SimulationAssessmentEntry = {
  templateId: string;
  title: string;
  template: AssessmentTemplate;
};

type Props = {
  simulationTemplateId: string;
  assessments: SimulationAssessmentEntry[];
  baselineAssessments?: BaselineAssessmentEntry[];
};

const BASELINE_TAB_ID = "__baseline__";

export function SimulationAssessmentsPanel({
  simulationTemplateId,
  assessments,
  baselineAssessments = [],
}: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const storageScope = useMemo(
    () => ({
      kind: "simulation" as const,
      simulationTemplateId,
    }),
    [simulationTemplateId],
  );

  const hasBaseline = baselineAssessments.length > 0;
  const allowedIds = [
    ...assessments.map((a) => a.templateId),
    ...(hasBaseline ? [BASELINE_TAB_ID] : []),
  ];

  const assessmentParam = searchParams.get("assessment");
  const chartTab = searchParams.get("tab");
  const assessmentTab =
    allowedIds.length > 0
      ? parseAssessmentTab(assessmentParam, allowedIds)
      : "";

  useEffect(() => {
    if (allowedIds.length === 0) return;
    if (chartTab !== "assessments") return;
    if (assessmentParam === assessmentTab) return;
    router.replace(
      buildSimulationTabHref(pathname, {
        tab: "assessments",
        assessment: assessmentTab,
      }),
      { scroll: false },
    );
  }, [
    assessmentParam,
    assessmentTab,
    allowedIds.length,
    chartTab,
    pathname,
    router,
  ]);

  if (allowedIds.length === 0) {
    return (
      <p className="text-muted-foreground text-sm">
        No assessments are available for this simulation.
      </p>
    );
  }

  return (
    <Tabs
      value={assessmentTab}
      onValueChange={(next) => {
        router.push(
          buildSimulationTabHref(pathname, {
            tab: "assessments",
            assessment: String(next),
          }),
          { scroll: false },
        );
      }}
      className="flex h-full min-h-0 flex-1 flex-col gap-4"
    >
      <TabsList variant="line" className="h-auto w-fit shrink-0">
        {assessments.map((a) => (
          <TabsTrigger
            key={a.templateId}
            value={a.templateId}
            className="flex-none"
          >
            {a.title}
          </TabsTrigger>
        ))}
        {hasBaseline ? (
          <TabsTrigger value={BASELINE_TAB_ID} className="flex-none">
            Prior / Baseline Assessments
          </TabsTrigger>
        ) : null}
      </TabsList>

      {assessments.map((a) => (
        <TabsContent
          key={a.templateId}
          value={a.templateId}
          className="mt-0 flex min-h-0 flex-1 flex-col"
        >
          <AssessmentRunner
            templateId={a.templateId}
            template={a.template}
            mode="embedded"
            storageScope={storageScope}
          />
        </TabsContent>
      ))}

      {hasBaseline ? (
        <TabsContent
          value={BASELINE_TAB_ID}
          className="mt-0 min-h-0 flex-1 overflow-y-auto pr-1"
        >
          <div className="space-y-4">
            {baselineAssessments.map((entry) => {
              const timestamp = [entry.date, entry.time]
                .filter(Boolean)
                .join(" ");
              return (
                <article
                  key={entry.id}
                  className="space-y-2 border-b border-border pb-4 last:border-0"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-medium">{entry.system}</p>
                    <Badge
                      variant={
                        entry.status === "Exception"
                          ? "destructive"
                          : "secondary"
                      }
                    >
                      {entry.status}
                    </Badge>
                    {timestamp ? (
                      <span className="text-muted-foreground text-xs">
                        {timestamp}
                      </span>
                    ) : null}
                  </div>
                  <p className="text-sm whitespace-pre-wrap">
                    {entry.findings || "—"}
                  </p>
                </article>
              );
            })}
          </div>
        </TabsContent>
      ) : null}
    </Tabs>
  );
}