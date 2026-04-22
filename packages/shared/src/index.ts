export type Confidence = "high" | "medium" | "at_risk";

export type ForecastInput = {
  estimateHours: number;
  allocationPercent: number;
  capacityHoursPerDay: number;
  dependencyDelayDays?: number;
};

export type ForecastResult = {
  totalDays: number;
  confidence: Confidence;
};

export function computeForecast(input: ForecastInput): ForecastResult {
  const effectiveHoursPerDay =
    input.capacityHoursPerDay * (input.allocationPercent / 100);
  const rawDays = input.estimateHours / Math.max(effectiveHoursPerDay, 0.1);
  const dependencyDays = input.dependencyDelayDays ?? 0;
  const totalDays = Math.ceil(rawDays + dependencyDays);

  const confidence: Confidence =
    input.allocationPercent >= 80
      ? "high"
      : input.allocationPercent >= 50
        ? "medium"
        : "at_risk";

  return { totalDays, confidence };
}
