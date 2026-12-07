import { describe, expect, it } from "vitest";

import { computeProductivity } from "@/utils/calculations";

describe("computeProductivity", () => {
  it("returns the documented productivity scenario", () => {
    const result = computeProductivity({
      advisors: 20,
      quotesPerDay: 4,
      workDays: 22,
      currentMinutes: 25,
      projectedMinutes: 10,
    });

    expect(result.savedMinutes).toBe(15);
    expect(result.monthlyHours).toBe(440);
    expect(result.reductionPct).toBe(60);
  });

  it("avoids negative savings when projected time is higher", () => {
    const result = computeProductivity({
      advisors: 20,
      quotesPerDay: 4,
      workDays: 22,
      currentMinutes: 10,
      projectedMinutes: 25,
    });

    expect(result.savedMinutes).toBe(0);
    expect(result.monthlyHours).toBe(0);
    expect(result.reductionPct).toBe(0);
  });
});
