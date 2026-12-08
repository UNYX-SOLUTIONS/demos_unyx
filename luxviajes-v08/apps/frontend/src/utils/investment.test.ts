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
      oneTime: 400,
      monthlyRecurring: 550,
      regularRecurring: 600,
      bundleActive: true,
      savingsMonth: 50,
      savingsYear: 600,
      initialPayment: 200,
      deliveryPayment: 200,
      firstYear: 7000,
      nextYear: 6600,
    });
  });

  it("removes the bundle discount when a recurring service is excluded", () => {
    const result = computeInvestment({ ...INITIAL_SELECTION, support: false });

    expect(result.oneTime).toBe(400);
    expect(result.monthlyRecurring).toBe(300);
    expect(result.regularRecurring).toBe(300);
    expect(result.bundleActive).toBe(false);
    expect(result.savingsMonth).toBe(0);
    expect(result.savingsYear).toBe(0);
    expect(result.firstYear).toBe(4000);
    expect(result.nextYear).toBe(3600);
  });

  it("keeps Kommo independent from the bundle discount", () => {
    const result = computeInvestment({ kommo: false, support: true, travel: true });

    expect(result.oneTime).toBe(0);
    expect(result.monthlyRecurring).toBe(550);
    expect(result.regularRecurring).toBe(600);
    expect(result.bundleActive).toBe(true);
    expect(result.savingsYear).toBe(600);
    expect(result.firstYear).toBe(6600);
  });

  it("supports an empty configuration", () => {
    const result = computeInvestment({ kommo: false, support: false, travel: false });

    expect(result).toEqual({
      oneTime: 0,
      monthlyRecurring: 0,
      regularRecurring: 0,
      bundleActive: false,
      savingsMonth: 0,
      savingsYear: 0,
      initialPayment: 0,
      deliveryPayment: 0,
      firstYear: 0,
      nextYear: 0,
    });
  });

  it("describes selected services in the local summary", () => {
    const totals = computeInvestment(INITIAL_SELECTION);
    const text = buildSummaryText(INITIAL_SELECTION, totals);

    expect(selectedServiceIds(INITIAL_SELECTION)).toHaveLength(3);
    expect(text).toContain("Inversión única: $400 + IVA");
    expect(text).toContain("Anticipo (50 %): $200 + IVA");
    expect(text).toContain("Pago contra entrega (50 %): $200 + IVA");
    expect(text).toContain("Inversión mensual recurrente: $550 + IVA");
    expect(text).toContain("Primer año: $7.000 + IVA");
    expect(text).toContain("Recurrente anual: $6.600 + IVA");
    expect(text).toContain("Ahorro anual por contratación conjunta: $600");
    expect(text).toContain("No constituye aceptación contractual");
  });
});
