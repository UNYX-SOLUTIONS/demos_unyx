import type { ProductivityInputs, ProductivityResult } from "@/types";

export function computeProductivity(input: ProductivityInputs): ProductivityResult {
  const savedMinutes = Math.max(0, input.currentMinutes - input.projectedMinutes);
  const volume = input.advisors * input.quotesPerDay * input.workDays;
  const monthlyHours = (volume * savedMinutes) / 60;
  const reductionPct =
    input.currentMinutes > 0 ? Math.round((savedMinutes / input.currentMinutes) * 100) : 0;

  return {
    savedMinutes,
    monthlyHours,
    reductionPct,
  };
}
