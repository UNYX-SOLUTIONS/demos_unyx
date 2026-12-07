import {
  ArrowRight,
  BadgeCheck,
  Banknote,
  BarChart3,
  CalendarClock,
  Check,
  CircleDollarSign,
  FileSpreadsheet,
  Landmark,
  LockKeyhole,
  ReceiptText,
  ScanLine,
  ShieldCheck,
  Wallet,
} from "lucide-react";

import { AppFrame } from "@/components/demos/DemoFrame";
import { PaymentHistory } from "@/components/demos/PaymentHistory";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { IconBubble } from "@/components/ui/IconBubble";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { createInitialFinance, RECEIPT, TRIP } from "@/data/demo";
import { formatUsd } from "@/utils/format";

const PROCESS = [
  { title: "Registro del comprobante", icon: ReceiptText },
  { title: "Aprobación de gerencia", icon: ShieldCheck },
  { title: "Actualización del saldo", icon: CircleDollarSign },
  { title: "Información para el cliente", icon: BadgeCheck },
];

const GROWTH = [
  { label: "Ingresos", icon: Banknote },
  { label: "Egresos", icon: Wallet },
  { label: "Cuentas por cobrar", icon: FileSpreadsheet },
  { label: "Cuentas por pagar", icon: ReceiptText },
  { label: "Rentabilidad", icon: BarChart3 },
  { label: "Bancos", icon: Landmark },
  { label: "Conciliación", icon: ScanLine },
  { label: "Reportes", icon: FileSpreadsheet },
  { label: "Auditoría", icon: ShieldCheck },
];

export function FinanceShowcase() {
  const finance = createInitialFinance();

  return (
    <section id="finance" className="bg-white py-16 sm:py-20">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="08 · UNYX TRAVEL · Finance"
            title="Control financiero sin salir de tu ecosistema."
            description="Finance es la primera fase propuesta de UNYX TRAVEL. Conecta el registro del abono en Kommo con una decisión de gerencia y una vista clara para el viajero."
          >
            <div className="mt-4 flex flex-wrap gap-1.5">
              <Badge tone="primary">Fase inicial propuesta</Badge>
              <Badge tone="neutral">Vista conceptual</Badge>
            </div>
          </SectionHeading>
        </Reveal>

        <Reveal>
          <div className="mt-8 grid gap-2 rounded-2xl border border-line bg-mist p-3 sm:grid-cols-4">
            {PROCESS.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={step.title} className="relative flex items-start gap-2 rounded-xl bg-white p-3">
                  <IconBubble icon={Icon} tone={index === 1 ? "blue" : "slate"} size="sm" />
                  <div>
                    <p className="font-mono text-[8px] font-semibold text-muted-2">
                      0{index + 1}
                    </p>
                    <p className="mt-0.5 text-[10px] font-semibold leading-tight text-brand">
                      {step.title}
                    </p>
                  </div>
                  {index < PROCESS.length - 1 ? (
                    <ArrowRight
                      className="absolute -right-2.5 top-1/2 hidden h-3.5 w-3.5 -translate-y-1/2 text-primary sm:block"
                      aria-hidden="true"
                    />
                  ) : null}
                </div>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-3 grid items-start gap-3 xl:grid-cols-2">
          <Reveal>
            <AppFrame
              title="Kommo · Widget financiero"
              badge={<Badge tone="neutral">{TRIP.reference}</Badge>}
            >
              <div className="flex items-center gap-3 border-b border-line pb-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary font-mono text-[11px] font-semibold text-white">
                  MG
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-brand">{TRIP.client}</p>
                  <p className="mt-0.5 truncate text-[10px] text-muted">
                    Cancún · 2 pasajeros · {TRIP.operation}
                  </p>
                </div>
                <div className="ml-auto text-right">
                  <p className="text-[8px] font-semibold uppercase tracking-wide text-muted-2">
                    Total del servicio
                  </p>
                  <p className="mt-0.5 font-mono text-sm font-semibold text-brand">
                    {formatUsd(finance.total)}
                  </p>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-1.5">
                <div className="rounded-lg border border-line bg-mist p-2.5">
                  <p className="text-[8px] font-semibold uppercase tracking-wide text-muted">
                    Aprobado
                  </p>
                  <p className="mt-1 font-mono text-xs font-semibold text-emerald-700">
                    {formatUsd(finance.approved)}
                  </p>
                </div>
                <div className="rounded-lg border border-line bg-warning-soft p-2.5">
                  <p className="text-[8px] font-semibold uppercase tracking-wide text-muted">
                    Pendiente
                  </p>
                  <p className="mt-1 font-mono text-xs font-semibold text-amber-700">
                    {formatUsd(finance.pending)}
                  </p>
                </div>
                <div className="rounded-lg border border-line bg-mist p-2.5">
                  <p className="text-[8px] font-semibold uppercase tracking-wide text-muted">
                    Saldo
                  </p>
                  <p className="mt-1 font-mono text-xs font-semibold text-brand">
                    {formatUsd(finance.balance)}
                  </p>
                </div>
              </div>

              <div className="mt-3">
                <div className="flex items-center justify-between text-[10px] text-muted">
                  <span>Progreso aprobado</span>
                  <span className="font-mono font-semibold text-brand">{finance.progress}%</span>
                </div>
                <div
                  className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-line"
                  role="progressbar"
                  aria-label="Progreso financiero de la operación"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={finance.progress}
                >
                  <div
                    className="h-full rounded-full bg-primary"
                    style={{ width: `${finance.progress}%` }}
                  />
                </div>
                <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 text-[8px] text-muted-2">
                  <span className="inline-flex items-center gap-1">
                    <CalendarClock className="h-3 w-3" aria-hidden="true" />
                    Límite {TRIP.paymentDeadline}
                  </span>
                  <span>{TRIP.advisor}</span>
                </div>
              </div>

              <div className="mt-3">
                <div className="mb-1 flex items-center justify-between">
                  <p className="text-[10px] font-semibold text-brand">Historial de abonos</p>
                  <p className="font-mono text-[8px] text-muted-2">4 movimientos</p>
                </div>
                <PaymentHistory payments={finance.payments} />
              </div>

              <p className="mt-2 border-t border-line pt-2 text-[8px] leading-relaxed text-muted-2">
                Widget conceptual. Ilustra la información que la asesora podría ver dentro de Kommo.
              </p>
            </AppFrame>
          </Reveal>

          <Reveal delay={80}>
            <AppFrame
              title="UNYX TRAVEL · Finance"
              badge={<Badge tone="primary">Aprobaciones</Badge>}
            >
              <div className="flex flex-wrap items-start justify-between gap-2 border-b border-line pb-3">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
                    Bandeja de gerencia
                  </p>
                  <p className="mt-1 text-sm font-semibold text-brand">
                    Comprobante {RECEIPT.reference}
                  </p>
                </div>
                <Badge tone="warning">Pendiente</Badge>
              </div>

              <div className="mt-3 flex items-center gap-3 rounded-xl border border-line bg-mist p-3">
                <span className="grid h-12 w-16 shrink-0 place-items-center rounded border border-line-strong bg-white font-mono text-[8px] font-semibold tracking-wider text-primary">
                  DEMO
                </span>
                <div className="min-w-0">
                  <p className="text-[8px] font-semibold uppercase tracking-wide text-muted">
                    Documento adjunto
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-brand">
                    Transferencia · {formatUsd(RECEIPT.amount, true)}
                  </p>
                  <p className="mt-0.5 text-[9px] text-muted-2">
                    {RECEIPT.date} · {RECEIPT.bank}
                  </p>
                </div>
              </div>

              <dl className="mt-3 grid grid-cols-2 gap-1.5">
                {[
                  ["Cliente", TRIP.client],
                  ["Asesora", RECEIPT.advisor],
                  ["Sucursal", RECEIPT.branch],
                  ["Valor del abono", formatUsd(RECEIPT.amount, true)],
                  ["Operación", RECEIPT.operation],
                  ["Estado del pago", "Pendiente de aprobación"],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-lg border border-line bg-mist p-2">
                    <dt className="text-[8px] font-semibold uppercase tracking-wide text-muted-2">
                      {label}
                    </dt>
                    <dd className="mt-0.5 break-words font-mono text-[9px] text-brand">{value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-3 rounded-lg border border-blue-100 bg-primary-soft/60 p-2.5">
                <p className="text-[9px] leading-relaxed text-blue-900">
                  <span className="font-semibold">Siguiente paso:</span> gerencia revisa el
                  comprobante y, al aprobarlo, el saldo se actualiza y la información queda
                  disponible para el viajero.
                </p>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-1.5" aria-hidden="true">
                <span className="inline-flex items-center gap-1 rounded-lg bg-primary px-3 py-2 text-[9px] font-semibold text-white">
                  <Check className="h-3 w-3" />
                  Aprobar
                </span>
                <span className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-white px-3 py-2 text-[9px] font-semibold text-red-700">
                  Rechazar
                </span>
                <span className="ml-auto inline-flex items-center gap-1 text-[8px] text-muted-2">
                  <LockKeyhole className="h-3 w-3" />
                  Controles ilustrativos
                </span>
              </div>

              <p className="mt-2 border-t border-line pt-2 text-[8px] leading-relaxed text-muted-2">
                No se realizan operaciones bancarias ni conciliación automática. Vista conceptual de
                la solución propuesta.
              </p>
            </AppFrame>
          </Reveal>
        </div>

        <div className="mt-4 grid gap-3 lg:grid-cols-[.9fr_1.1fr]">
          <Reveal>
            <div className="rounded-2xl border border-line bg-white p-5">
              <Badge tone="primary">Fase inicial propuesta</Badge>
              <h3 className="mt-3 font-display text-xl font-semibold text-brand">
                Lo que Finance resolvería primero.
              </h3>
              <ul className="mt-3 space-y-1.5">
                {[
                  "Pagos y abonos visibles en la operación.",
                  "Aprobaciones de gerencia con comprobante adjunto.",
                  "Saldo pendiente y fecha límite compartidos.",
                  "Información financiera disponible para el viajero.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-1.5 text-[10px] leading-relaxed text-muted">
                    <Check className="mt-0.5 h-3 w-3 shrink-0 text-primary" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="rounded-2xl border border-line bg-mist p-5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                    Visión de crecimiento
                  </p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-brand">
                    El módulo financiero puede crecer por fases.
                  </h3>
                </div>
                <Badge tone="warning">Evolución posterior</Badge>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                {GROWTH.map((item) => {
                  const Icon = item.icon;
                  return (
                    <span
                      key={item.label}
                      className="flex items-center gap-1.5 rounded-lg border border-line bg-white px-2 py-1.5 text-[9px] text-muted"
                    >
                      <Icon className="h-3 w-3 shrink-0 text-primary" aria-hidden="true" />
                      {item.label}
                    </span>
                  );
                })}
              </div>
              <p className="mt-3 text-[9px] leading-relaxed text-muted-2">
                La primera fase se concentra en la operación de pagos y aprobaciones. La expansión
                contable y financiera se define con gerencia.
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
