export type CascadeForecastDto = {
  nodes: Array<{
    id: string;
    kind: "work_item" | "milestone" | "release" | "initiative";
    estimateHours: number;
    allocationPercent: number;
    capacityHoursPerDay: number;
    dependencyDelayDays: number;
    baselineDate: string;
  }>;
};
