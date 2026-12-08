import {
  ArrowRight,
  Check,
  ChevronRight,
  Info,
  ReceiptText,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react";

import { Accordion } from "@/components/ui/Accordion";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { IconBubble } from "@/components/ui/IconBubble";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  HIRING_BUNDLE_NOTE,
  HIRING_COMPARISON,
  HIRING_NOTE,
  HIRING_PLAN,
  MOGU_DATA,
  MOGU_NOTES,
  MOGU_ROWS,
} from "@/data/comparisons";
import { COMMERCIAL_CONDITIONS, PENDING_CONDITIONS, SCOPE_EXCLUSIONS } from "@/data/conditions";
import { PRICING_NOTES, SERVICES } from "@/data/pricing";
import type { InvestmentComputation, ServiceSelection } from "@/types";
import { BUNDLE_PRICE, BUNDLE_REGULAR_PRICE } from "@/utils/investment";
import { formatPercent, formatUsd } from "@/utils/format";
import { cn } from "@/utils/cn";

function PricingCard({
  service,
  selected,
  onToggle,
}: {
  service: (typeof SERVICES)[number];
  selected: boolean;
  onToggle: () => void;
}) {
  const dark = Boolean(service.featured);

  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onToggle}
      className={cn(
        "group flex h-full w-full flex-col rounded-2xl border p-5 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
        dark
          ? "border-white/10 bg-ink-2 text-white"
          : "border-line bg-white text-brand shadow-card hover:border-line-strong",
        selected && !dark && "border-primary bg-primary-soft/30 ring-2 ring-primary/10",
        selected && dark && "border-accent/70 ring-2 ring-sky-400/20"
      )}
    >
      <span className="flex w-full items-start justify-between gap-3">
        <span className="min-w-0">
          <span
            className={cn(
              "font-mono text-[9px] font-semibold uppercase tracking-[0.14em]",
              dark ? "text-accent" : "text-primary"
            )}
          >
            {service.kicker}
          </span>
          <span
            className={cn(
              "mt-1 block font-display text-xl font-semibold leading-tight",
              dark ? "text-white" : "text-brand"
            )}
          >
            {service.name}
          </span>
        </span>
        <span
          className={cn(
            "grid h-6 w-6 shrink-0 place-items-center rounded-full border transition-colors",
            selected
              ? dark
                ? "border-accent bg-accent text-ink"
                : "border-primary bg-primary text-white"
              : dark
                ? "border-white/20 text-transparent"
                : "border-line-strong text-transparent"
          )}
          aria-hidden="true"
        >
          <Check className="h-3.5 w-3.5" />
        </span>
      </span>

      <span
        className={cn(
          "mt-2 block text-[11px] leading-relaxed",
          dark ? "text-slate-400" : "text-muted"
        )}
      >
        {service.description}
      </span>

      <span className="mt-3 flex flex-wrap gap-1.5">
        {service.bullets.map((item) => (
          <span
            key={item}
            className={cn(
              "inline-flex items-center gap-1 rounded-md border px-1.5 py-1 text-[8px] leading-tight",
              dark ? "border-white/10 bg-white/5 text-slate-300" : "border-line bg-mist text-muted"
            )}
          >
            <Check className={cn("h-2.5 w-2.5", dark ? "text-accent" : "text-primary")} aria-hidden="true" />
            {item}
          </span>
        ))}
      </span>

      <span
        className={cn(
          "mt-auto flex w-full items-end justify-between gap-3 border-t pt-4",
          dark ? "border-white/10" : "border-line"
        )}
      >
        <span>
          <span className={cn("block font-mono text-base font-semibold", dark ? "text-white" : "text-brand")}>
            {service.priceLabel}
          </span>
          <span className={cn("mt-0.5 block text-[9px]", dark ? "text-slate-500" : "text-muted-2")}>
            {service.cadence === "project"
              ? "Inversión única · 50 % inicio y 50 % contra entrega"
              : "Servicio recurrente mensual"}
          </span>
        </span>
        <span
          className={cn(
            "text-[9px] font-semibold",
            selected ? (dark ? "text-accent" : "text-primary") : "text-muted-2"
          )}
        >
          {selected ? "Incluido" : "Incluir"}
        </span>
      </span>
    </button>
  );
}

function PlanIntegralBanner({ active }: { active: boolean }) {
  const savingsMonth = BUNDLE_REGULAR_PRICE - BUNDLE_PRICE;

  return (
    <div
      className={cn(
        "mt-3 flex flex-col gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center sm:justify-between",
        active ? "border-primary/40 bg-primary-soft/60" : "border-line bg-mist"
      )}
    >
      <div className="flex items-start gap-2.5">
        <IconBubble icon={Sparkles} tone={active ? "blue" : "slate"} size="sm" />
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-primary">
              Plan Integral Luxviajes
            </p>
            <Badge tone={active ? "positive" : "neutral"}>
              {active ? "Activo en tu selección" : "Se activa con ambos servicios"}
            </Badge>
          </div>
          <p className="mt-1 font-display text-lg font-semibold text-brand">
            Más capacidades. Una mejor inversión.
          </p>
          <p className="mt-0.5 max-w-xl text-[10px] leading-relaxed text-muted">
            Contrata conjuntamente el Departamento Tecnológico Externo y UNYX TRAVEL y accede a una
            tarifa preferencial de {formatUsd(BUNDLE_PRICE)} mensuales.
          </p>
        </div>
      </div>

      <div className="shrink-0">
        <div className="flex items-baseline gap-2">
          <span className="font-mono text-sm text-muted-2 line-through">
            {formatUsd(BUNDLE_REGULAR_PRICE)}/mes
          </span>
          <span className="font-display text-2xl font-bold text-brand">
            {formatUsd(BUNDLE_PRICE)}
            <span className="ml-0.5 font-sans text-xs font-medium text-muted">/mes + IVA</span>
          </span>
        </div>
        <p className="mt-0.5 text-right text-[9px] font-semibold text-emerald-700">
          Ahorro {formatUsd(savingsMonth)}/mes · {formatUsd(savingsMonth * 12)}/año ·{" "}
          {formatPercent((savingsMonth / BUNDLE_REGULAR_PRICE) * 100, 1)}
        </p>
      </div>
    </div>
  );
}

function MoguComparison() {
  const unyxWidth = (MOGU_DATA.unyxPrice / MOGU_DATA.competitorPrice) * 100;

  return (
    <div className="min-w-0 rounded-2xl border border-line bg-white p-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
            Comparación referencial
          </p>
          <h3 className="mt-1 font-display text-xl font-semibold text-brand">
            MOGU Enterprise vs. UNYX TRAVEL
          </h3>
        </div>
        <Badge tone="neutral">Referencia de mercado</Badge>
      </div>

      <div className="mt-4 grid min-w-0 gap-4 lg:grid-cols-[1fr_180px] lg:items-center">
        <div className="space-y-2.5">
          <div>
            <div className="flex items-center justify-between gap-3 text-[10px]">
              <span className="font-semibold text-brand">MOGU Enterprise</span>
              <span className="font-mono text-muted">desde {formatUsd(MOGU_DATA.competitorPrice)}/año</span>
            </div>
            <div className="mt-1 h-4 overflow-hidden rounded-md bg-mist">
              <div
                className="flex h-full items-center justify-end rounded-md bg-slate-400 pr-2 font-mono text-[8px] font-semibold text-white"
                style={{ width: "100%" }}
              >
                {formatUsd(MOGU_DATA.competitorPrice)}
              </div>
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between gap-3 text-[10px]">
              <span className="font-semibold text-brand">UNYX TRAVEL</span>
              <span className="font-mono text-muted">{formatUsd(MOGU_DATA.unyxPrice)}/año + IVA</span>
            </div>
            <div className="mt-1 h-4 overflow-hidden rounded-md bg-mist">
              <div
                className="flex h-full items-center justify-end rounded-md bg-primary pr-2 font-mono text-[8px] font-semibold text-white"
                style={{ width: `${unyxWidth}%` }}
              >
                {formatUsd(MOGU_DATA.unyxPrice)}
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-blue-200 bg-primary-soft p-3">
          <p className="text-[8px] font-bold uppercase tracking-wide text-blue-900">Diferencia nominal</p>
          <p className="mt-1 font-display text-2xl font-bold text-blue-950">
            {formatUsd(MOGU_DATA.difference)}
            <span className="text-xs font-medium">/año</span>
          </p>
          <p className="mt-1 text-[8px] leading-relaxed text-blue-900/70">
            ≈ {formatPercent(MOGU_DATA.differencePct, 1)} menos en la referencia anual. No implica
            equivalencia funcional ni tributaria.
          </p>
        </div>
      </div>

      <div className="mt-4 min-w-0 overflow-x-auto">
        <table className="w-full min-w-[600px] border-collapse text-left text-[10px]">
          <thead>
            <tr>
              <th className="border-b border-line bg-mist px-2.5 py-2 text-[8px] font-bold uppercase tracking-wide text-muted">
                Concepto
              </th>
              <th className="border-b border-line bg-mist px-2.5 py-2 text-[8px] font-bold uppercase tracking-wide text-muted">
                MOGU Enterprise
              </th>
              <th className="border-b border-line bg-mist px-2.5 py-2 text-[8px] font-bold uppercase tracking-wide text-muted">
                UNYX TRAVEL
              </th>
            </tr>
          </thead>
          <tbody>
            {MOGU_ROWS.map((row) => (
              <tr key={row.criterion}>
                <th className="border-b border-line px-2.5 py-2 font-semibold text-brand">
                  {row.criterion}
                </th>
                <td className="border-b border-line px-2.5 py-2 text-muted">{row.competitor}</td>
                <td className="border-b border-line px-2.5 py-2 text-blue-900">{row.unyx}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ul className="mt-3 space-y-1">
        {MOGU_NOTES.map((note) => (
          <li key={note} className="flex items-start gap-1.5 text-[8px] leading-relaxed text-muted-2">
            <Info className="mt-0.5 h-3 w-3 shrink-0" aria-hidden="true" />
            {note}
          </li>
        ))}
      </ul>
    </div>
  );
}

function HiringComparison() {
  return (
    <div className="rounded-2xl border border-line bg-mist p-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
            Contratación interna
          </p>
          <h3 className="mt-1 font-display text-xl font-semibold text-brand">
            Una persona frente a un equipo.
          </h3>
        </div>
        <Badge tone="primary">Referencia mensual</Badge>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-1.5">
        <div className="rounded-xl border border-line bg-white p-3">
          <p className="text-[8px] uppercase tracking-wide text-muted-2">Salario base de referencia</p>
          <p className="mt-1 font-mono text-base font-semibold text-brand">
            {formatUsd(HIRING_COMPARISON.salary)}/mes
          </p>
        </div>
        <div className="rounded-xl border border-blue-200 bg-primary-soft p-3">
          <p className="text-[8px] uppercase tracking-wide text-muted-2">Departamento Tecnológico</p>
          <p className="mt-1 font-mono text-base font-semibold text-blue-900">
            {formatUsd(HIRING_COMPARISON.team)}/mes
          </p>
        </div>
        <div className="rounded-xl border border-line bg-white p-3">
          <p className="text-[8px] uppercase tracking-wide text-muted-2">Diferencia mensual</p>
          <p className="mt-1 font-mono text-base font-semibold text-emerald-700">
            {formatUsd(HIRING_COMPARISON.differenceMonth)}
          </p>
        </div>
        <div className="rounded-xl border border-line bg-white p-3">
          <p className="text-[8px] uppercase tracking-wide text-muted-2">Diferencia anual</p>
          <p className="mt-1 font-mono text-base font-semibold text-emerald-700">
            {formatUsd(HIRING_COMPARISON.differenceYear)}
          </p>
        </div>
      </div>

      <div className="mt-2 flex items-center justify-between gap-2 rounded-xl border border-line bg-white px-3 py-2.5">
        <p className="text-[9px] text-muted">Reducción respecto al salario base</p>
        <p className="font-mono text-sm font-semibold text-emerald-700">
          {formatPercent(HIRING_COMPARISON.reductionPct, 1)}
        </p>
      </div>

      <div className="mt-3 rounded-xl border border-blue-200 bg-primary-soft p-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[9px] font-bold uppercase tracking-wide text-blue-900">
            Plan Integral Luxviajes
          </p>
          <span className="font-mono text-sm font-semibold text-blue-950">
            {formatUsd(HIRING_PLAN.bundle)}/mes + IVA
          </span>
        </div>
        <p className="mt-1 text-[9px] leading-relaxed text-blue-900/80">{HIRING_BUNDLE_NOTE}</p>
        <p className="mt-1.5 font-mono text-[10px] font-semibold text-blue-900">
          + {formatUsd(HIRING_PLAN.differenceVsSalary)}/mes respecto al salario base de referencia
        </p>
      </div>

      <p className="mt-3 text-[9px] leading-relaxed text-muted">{HIRING_NOTE}</p>

      <div className="mt-3 flex items-start gap-2 border-t border-line pt-3">
        <IconBubble icon={UserRound} tone="blue" size="sm" />
        <p className="text-[9px] leading-relaxed text-muted">
          El valor diferencial no es solo el costo: es el acceso a un equipo multidisciplinario, con
          especialidades coordinadas y continuidad documentada.
        </p>
      </div>
    </div>
  );
}

export function Investment({
  selection,
  totals,
  onToggleService,
  onOpenSummary,
}: {
  selection: ServiceSelection;
  totals: InvestmentComputation;
  onToggleService: (id: keyof ServiceSelection) => void;
  onOpenSummary: () => void;
}) {
  return (
    <section id="inversion" className="bg-white py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="14 · Propuesta comercial"
          title="Una inversión adaptada a Luxviajes."
          description="Aquí comienzan los valores comerciales. Los servicios se pueden seleccionar por separado; el configurador recalcula la inversión según la combinación elegida."
        />

        <div className="mt-8 grid gap-3 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <PricingCard
              key={service.id}
              service={service}
              selected={selection[service.id]}
              onToggle={() => onToggleService(service.id)}
            />
          ))}
        </div>

        <PlanIntegralBanner active={totals.bundleActive} />

        <div className="mt-5 overflow-hidden rounded-2xl border border-ink-3 bg-ink text-white">
          <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-accent">
                    Configuración actual
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold">
                    Dos conceptos de inversión.
                  </h3>
                </div>
                <Badge tone="dark">USD · sin IVA</Badge>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2">
                <div className="rounded-xl border border-accent/30 bg-sky-400/10 p-3.5">
                  <p className="text-[9px] font-semibold uppercase tracking-wide text-slate-400">
                    Inversión única
                  </p>
                  <p className="mt-1.5 font-display text-3xl font-bold text-white sm:text-4xl" data-testid="investment-oneTime">
                    {formatUsd(totals.oneTime)}
                    <span className="ml-1 font-sans text-xs font-medium text-slate-400">+ IVA</span>
                  </p>
                  <p className="mt-1 text-[9px] text-slate-500">
                    No recurrente · 50 % inicio y 50 % contra entrega
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
                  <p className="text-[9px] font-semibold uppercase tracking-wide text-slate-400">
                    Inversión mensual recurrente
                  </p>
                  <p className="mt-1.5 font-display text-3xl font-bold text-white sm:text-4xl" data-testid="investment-monthly">
                    {formatUsd(totals.monthlyRecurring)}
                    <span className="ml-1 font-sans text-xs font-medium text-slate-400">/mes</span>
                  </p>
                  <p className="mt-1 flex flex-wrap items-center gap-1.5 text-[9px] text-slate-500">
                    <span>+ IVA</span>
                    {totals.bundleActive ? (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="line-through">{formatUsd(totals.regularRecurring)}/mes</span>
                        <span className="font-semibold text-emerald-300">Plan Integral</span>
                      </>
                    ) : null}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 border-t border-white/10 pt-3 text-[9px] text-slate-400">
                <span>
                  Anticipo (50 %):{" "}
                  <strong className="font-semibold text-white">{formatUsd(totals.initialPayment)}</strong>
                </span>
                <span>
                  Contra entrega (50 %):{" "}
                  <strong className="font-semibold text-white">{formatUsd(totals.deliveryPayment)}</strong>
                </span>
                <span>
                  Primer año:{" "}
                  <strong className="font-semibold text-white">{formatUsd(totals.firstYear)}</strong>
                </span>
                <span>
                  Recurrente anual:{" "}
                  <strong className="font-semibold text-white">{formatUsd(totals.nextYear)}</strong>
                </span>
                {totals.bundleActive ? (
                  <span>
                    Ahorro anual:{" "}
                    <strong className="font-semibold text-emerald-300">{formatUsd(totals.savingsYear)}</strong>
                  </span>
                ) : null}
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
              <div className="flex items-start gap-2">
                <ReceiptText className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-white">Resumen de la propuesta</p>
                  <p className="mt-1 text-[9px] leading-relaxed text-slate-400">
                    Genera y copia un resumen local con los servicios seleccionados y las condiciones
                    pendientes.
                  </p>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {Object.entries(selection)
                  .filter(([, selected]) => selected)
                  .map(([id]) => (
                    <Badge key={id} tone="dark">
                      {SERVICES.find((service) => service.id === id)?.shortName}
                    </Badge>
                  ))}
                {Object.values(selection).every((value) => !value) ? (
                  <Badge tone="dark">Sin servicios</Badge>
                ) : null}
              </div>
              <Button type="button" className="mt-4 w-full" size="sm" onClick={onOpenSummary}>
                Ver y copiar resumen
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
              <p className="mt-2 text-[8px] leading-relaxed text-slate-500">
                No constituye aceptación contractual ni envía información.
              </p>
            </div>
          </div>

          <div className="border-t border-white/10 px-5 py-3 sm:px-6">
            <ul className="flex flex-wrap gap-x-4 gap-y-1">
              {PRICING_NOTES.map((note) => (
                <li key={note} className="flex items-start gap-1 text-[8px] leading-relaxed text-slate-500">
                  <Info className="mt-0.5 h-2.5 w-2.5 shrink-0" aria-hidden="true" />
                  {note}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 grid gap-3 lg:grid-cols-[1.15fr_.85fr]">
          <MoguComparison />
          <HiringComparison />
        </div>

        <div className="mt-3 grid gap-3 lg:grid-cols-2">
          <Accordion
            title="Condiciones comerciales"
            description="IVA, modalidad de pago, licencias y usuarios internos."
          >
            <ul className="space-y-2">
              {COMMERCIAL_CONDITIONS.map((condition) => (
                <li key={condition} className="flex items-start gap-1.5 text-[10px] leading-relaxed text-muted">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                  {condition}
                </li>
              ))}
            </ul>
            <div className="mt-4 rounded-lg border border-line bg-mist p-2.5">
              <p className="text-[9px] font-semibold text-brand">Condiciones pendientes</p>
              <ul className="mt-1.5 space-y-1">
                {PENDING_CONDITIONS.map((condition) => (
                  <li key={condition} className="flex items-start gap-1.5 text-[9px] leading-relaxed text-muted">
                    <ChevronRight className="mt-0.5 h-3 w-3 shrink-0 text-primary" aria-hidden="true" />
                    {condition}
                  </li>
                ))}
              </ul>
            </div>
          </Accordion>

          <Accordion
            title="Alcance y exclusiones"
            description="Límites del acompañamiento y de la primera fase de producto."
          >
            <ul className="space-y-2">
              {SCOPE_EXCLUSIONS.map((item) => (
                <li key={item} className="flex items-start gap-1.5 text-[10px] leading-relaxed text-muted">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </Accordion>
        </div>

        <p className="mt-4 flex items-start gap-1.5 text-[9px] leading-relaxed text-muted-2">
          <ShieldCheck className="mt-0.5 h-3 w-3 shrink-0 text-primary" aria-hidden="true" />
          Los valores anuales son información secundaria. La inversión única no es recurrente y las
          licencias de terceros mantienen sus condiciones.
        </p>
      </Container>
    </section>
  );
}
