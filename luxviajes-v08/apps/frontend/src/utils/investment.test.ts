import { describe, expect, it } from "vitest";

import {
  INITIAL_SELECTION,
  buildSummaryText,
  computeInvestment,
  selectedServiceIds,
} from "@/utils/investment";

describe("computeInvestment", () => {
  it("returns the documented values with all three services", () => {
    const result = computeInvestment(INITIAL_SELECTION);

    expect(result).toEqual({
      recurring: 550,
      project: 600,
      installment: 200,
      first3: 750,
      from4: 550,
      firstYear: 7200,
      nextYear: 6600,
    });
  });

  it("recalculates when the support service is excluded", () => {
    const result = computeInvestment({ ...INITIAL_SELECTION, support: false });

    expect(result.recurring).toBe(300);
    expect(result.first3).toBe(500);
    expect(result.from4).toBe(300);
    expect(result.firstYear).toBe(4200);
    expect(result.nextYear).toBe(3600);
  });

  it("supports an empty configuration", () => {
    const result = computeInvestment({ kommo: false, support: false, travel: false });

    expect(result).toEqual({
      recurring: 0,
      project: 0,
      installment: 0,
      first3: 0,
      from4: 0,
      firstYear: 0,
      nextYear: 0,
    });
  });

  it("describes selected services in the local summary", () => {
    const totals = computeInvestment(INITIAL_SELECTION);
    const text = buildSummaryText(INITIAL_SELECTION, totals);

    expect(selectedServiceIds(INITIAL_SELECTION)).toHaveLength(3);
    expect(text).toContain("Primeros 3 meses: $750/mes + IVA");
    expect(text).toContain("No constituye aceptación contractual");
  });
});
