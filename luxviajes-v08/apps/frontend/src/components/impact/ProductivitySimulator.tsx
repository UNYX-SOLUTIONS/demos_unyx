import { useMemo, useState } from "react";
import { Info } from "lucide-react";

import { NumberField } from "@/components/ui/NumberField";
import type { ProductivityInputs } from "@/types";
import { computeProductivity } from "@/utils/calculations";
import { formatNumber, formatPercent } from "@/utils/format";

const INITIAL: ProductivityInputs = {
  advisors: 20,
  quotesPerDay: 4,
  workDays: 22,
  currentMinutes: 25,
  projectedMinutes: 10,
};

export function ProductivitySimulator() {
  const [inputs, setInputs] = useState(INITIAL);
  const result = useMemo(() => computeProductivity(inputs), [inputs]);

  const set = <K extends keyof ProductivityInputs>(key: K, value: ProductivityInputs[K]) => {
    setInputs((current) => ({ ...current, [key]: value }));
  };

  return (
    <div data-testid="productivity-simulator">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        <NumberField label="Asesoras" value={inputs.advisors} min={1} onChange={(value) => set("advisors", value)} />
        <NumberField
          label="Cotizaciones / día"
          value={inputs.quotesPerDay}
          min={1}
          onChange={(value) => set("quotesPerDay", value)}
        />
        <NumberField
          label="Días laborales"
          value={inputs.workDays}
          min={1}
          max={31}
          onChange={(value) => set("workDays", value)}
        />
        <NumberField
          label="Minutos actuales / cotización"
          value={inputs.currentMinutes}
          min={1}
          onChange={(value) => set("currentMinutes", value)}
        />
        <NumberField
          label="Minutos proyectados"
          value={inputs.projectedMinutes}
          min={0}
          onChange={(value) => set("projectedMinutes", value)}
        />
      </div>

      <div className="mt-3 grid grid-cols-1 gap-1.5 sm:grid-cols-3" aria-live="polite">
        <div className="rounded-lg border border-line bg-mist p-3">
          <p className="text-[8px] font-semibold uppercase tracking-wide text-muted">
            Tiempo recuperado / cotización
          </p>
          <p className="mt-1 font-mono text-base font-semibold text-brand" data-testid="productivity-minutes">
            {formatNumber(result.savedMinutes)} min
          </p>
        </div>
        <div className="rounded-lg border border-blue-200 bg-primary-soft p-3">
          <p className="text-[8px] font-semibold uppercase tracking-wide text-muted">
            Capacidad recuperada / mes
          </p>
          <p className="mt-1 font-mono text-base font-semibold text-brand" data-testid="productivity-hours">
            {formatNumber(result.monthlyHours)} h
          </p>
        </div>
        <div className="rounded-lg border border-emerald-200 bg-positive-soft p-3">
          <p className="text-[8px] font-semibold uppercase tracking-wide text-muted">
            Reducción del tiempo
          </p>
          <p className="mt-1 font-mono text-base font-semibold text-brand" data-testid="productivity-reduction">
            {formatPercent(result.reductionPct)}
          </p>
        </div>
      </div>

      <div className="mt-3 flex items-start gap-2 rounded-lg border border-line bg-mist p-2.5">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
        <p className="text-[9px] leading-relaxed text-muted">
          Escenario ilustrativo. No representa resultados medidos, ahorro efectivo ni una reducción
          garantizada. Las variables son editables para explorar el impacto.
        </p>
      </div>
    </div>
  );
}
