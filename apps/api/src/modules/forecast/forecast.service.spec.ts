import { describe, expect, it } from "vitest";
import { ForecastService } from "./forecast.service.js";

describe("ForecastService", () => {
  it("calculates forecast confidence and projected date", () => {
    const service = new ForecastService();
    const result = service.recalculateForecast({
      estimateHours: 20,
      allocationPercent: 80,
      capacityHoursPerDay: 8,
      dependencyDelayDays: 1,
    });

    expect(result.deltaDays).toBeGreaterThan(0);
    expect(["high", "medium", "at_risk"]).toContain(result.confidence);
  });
});
