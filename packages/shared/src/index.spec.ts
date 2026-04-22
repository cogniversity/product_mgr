import { describe, expect, it } from "vitest";
import { computeForecast } from "./index.js";

describe("computeForecast", () => {
  it("returns a high confidence result for high allocation", () => {
    const result = computeForecast({
      estimateHours: 16,
      allocationPercent: 90,
      capacityHoursPerDay: 8,
    });

    expect(result.totalDays).toBe(3);
    expect(result.confidence).toBe("high");
  });
});
