import type { ReactNode } from "react";
import {
  CalendarDays,
  Check,
  CreditCard,
  FileText,
  LayoutDashboard,
  Lock,
  Mail,
  Users,
} from "lucide-react";

function BrowserFrame({
  label,
  children,
  className = "",
  dark = false,
}: {
  label: string;
  children: ReactNode;
  className?: string;
  dark?: boolean;
}) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border shadow-xl ${
        dark
          ? "border-slate-700 bg-ink text-white"
          : "border-slate-200 bg-white text-ink"
      } ${className}`}
    >
      <div
        className={`flex items-center justify-between gap-2 border-b px-3 py-2 ${
          dark ? "border-white/10 bg-white/5" : "border-slate-100 bg-slate-50"
        }`}
      >
        <div className="flex items-center gap-1" aria-hidden="true">
          <span className="h-1.5 w-1.5 rounded-full bg-clay-500/70" />
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              dark ? "bg-slate-600" : "bg-slate-300"
            }`}
          />
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              dark ? "bg-slate-600" : "bg-slate-300"
            }`}
          />
        </div>
        <span
          className={`truncate rounded-md px-2 py-0.5 text-[8px] font-semibold ${
            dark ? "bg-white/10 text-slate-300" : "bg-white text-slate-500"
          }`}
        >
          {label}
        </span>
        <span className="w-8" aria-hidden="true" />
      </div>
      {children}
    </div>
  );
}

export function BrandHomeMockup() {
  return (
    <BrowserFrame label="paola-by-luxviajes.com · inicio" className="bg-sand-50">
      <div className="mockup-sand p-3.5 sm:p-4">
        <div className="flex items-center justify-between gap-2">
          <p className="font-editorial text-sm font-medium tracking-tight text-ink">
            Paola
          </p>
          <div className="hidden items-center gap-2 text-[7px] font-semibold uppercase tracking-wide text-clay-600 sm:flex">
            <span>Guías</span>
            <span>Asesorías</span>
            <span>Sobre mí</span>
          </div>
          <span className="rounded-full bg-ink px-2 py-1 text-[7px] font-bold text-white">
            Reservar
          </span>
        </div>

        <div className="mt-4 grid grid-cols-[1.05fr_0.95fr] items-end gap-3">
          <div>
            <p className="text-[7px] font-bold uppercase tracking-[0.2em] text-clay-600">
              Marca personal
            </p>
            <p className="mt-1 font-editorial text-lg font-medium leading-[1.05] text-ink sm:text-xl">
              Viajar con calma,
              <br />
              decidir con claridad.
            </p>
            <p className="mt-2 text-[8px] leading-relaxed text-slate-600">
              Guías y asesorías para planificar cada etapa de tu viaje.
            </p>
            <div className="mt-2.5 flex gap-1.5">
              <span className="rounded-full bg-clay-500 px-2 py-1 text-[7px] font-bold text-white">
                Ver guías
              </span>
              <span className="rounded-full border border-clay-500/30 bg-white/60 px-2 py-1 text-[7px] font-bold text-clay-600">
                Agendar
              </span>
            </div>
          </div>
          <div
            className="noise-edge relative h-28 overflow-hidden rounded-xl bg-slate-800 bg-cover bg-center sm:h-32"
            style={{ backgroundImage: "url('/paola/miami.jpg')" }}
          >
            <span className="absolute bottom-1.5 left-1.5 rounded-full bg-black/40 px-1.5 py-0.5 text-[6px] font-semibold uppercase tracking-wide text-white">
              Paola · Miami
            </span>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2">
          {["Guías PDF", "Asesorías", "Recursos"].map((item) => (
            <div
              key={item}
              className="rounded-lg border border-white/70 bg-white/70 px-2 py-1.5 text-center text-[7px] font-semibold text-slate-700"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </BrowserFrame>
  );
}

export function StoreMockup() {
  const products = [
    { title: "Guía de visas", tag: "PDF", image: "/paola/orlando.jpg" },
    { title: "Guía de viaje", tag: "PDF", image: "/paola/miami.jpg" },
    { title: "Checklist", tag: "PDF", image: "/paola/capadocia.jpg" },
  ];

  return (
    <BrowserFrame label="tienda de infoproductos">
      <div className="p-3.5 sm:p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[7px] font-bold uppercase tracking-[0.2em] text-blue-600">
              Catálogo
            </p>
            <p className="font-display text-sm font-bold text-slate-900">
              Guías digitales
            </p>
          </div>
          <span className="rounded-full border border-slate-200 px-2 py-0.5 text-[7px] font-semibold text-slate-500">
            Carrito · 1
          </span>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2">
          {products.map((product) => (
            <div
              key={product.title}
              className="overflow-hidden rounded-lg border border-slate-200 bg-white"
            >
              <div
                className="relative h-12 bg-slate-800 bg-cover bg-center"
                style={{ backgroundImage: `url('${product.image}')` }}
              >
                <span className="absolute right-1 top-1 rounded bg-white/90 px-1 py-0.5 text-[6px] font-bold text-clay-600">
                  {product.tag}
                </span>
              </div>
              <div className="p-1.5">
                <p className="truncate text-[7px] font-bold text-slate-800">
                  {product.title}
                </p>
                <p className="mt-0.5 text-[6px] text-slate-500">
                  Descarga segura
                </p>
                <span className="mt-1.5 block rounded bg-blue-600 py-0.5 text-center text-[6px] font-bold text-white">
                  Ver detalle
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3 flex items-center gap-1.5 rounded-lg bg-blue-50 px-2 py-1.5 text-[7px] text-blue-700">
          <Lock className="h-2.5 w-2.5 shrink-0" aria-hidden="true" />
          Pago verificado antes de habilitar la descarga.
        </div>
      </div>
    </BrowserFrame>
  );
}

export function BookingMockup() {
  const days = [
    { day: "Lun", date: "08", active: true },
    { day: "Mar", date: "09", active: false },
    { day: "Mié", date: "10", active: false },
    { day: "Jue", date: "11", active: false },
  ];

  return (
    <BrowserFrame label="reserva de asesoría">
      <div className="p-3.5 sm:p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-[7px] font-bold uppercase tracking-[0.2em] text-teal-600">
              Agenda
            </p>
            <p className="font-display text-sm font-bold text-slate-900">
              Asesoría de viaje
            </p>
            <p className="mt-0.5 text-[7px] text-slate-500">
              Virtual · duración configurable
            </p>
          </div>
          <span className="rounded-full bg-teal-50 px-2 py-0.5 text-[6px] font-bold text-teal-700">
            Disponible
          </span>
        </div>

        <div className="mt-3 grid grid-cols-4 gap-1.5">
          {days.map((item) => (
            <div
              key={item.day}
              className={`rounded-lg border py-1.5 text-center ${
                item.active
                  ? "border-teal-300 bg-teal-50 text-teal-800"
                  : "border-slate-200 bg-white text-slate-500"
              }`}
            >
              <p className="text-[6px] font-semibold uppercase">{item.day}</p>
              <p className="text-[9px] font-bold">{item.date}</p>
            </div>
          ))}
        </div>

        <div className="mt-2.5 grid grid-cols-3 gap-1.5">
          {["09:00", "10:30", "15:00"].map((time, index) => (
            <div
              key={time}
              className={`rounded-md border py-1 text-center text-[7px] font-semibold ${
                index === 1
                  ? "border-teal-400 bg-teal-400/15 text-teal-800"
                  : "border-slate-200 text-slate-600"
              }`}
            >
              {time}
            </div>
          ))}
        </div>

        <div className="mt-2.5 flex items-center justify-between gap-2 rounded-lg bg-ink px-2.5 py-1.5 text-white">
          <span className="flex items-center gap-1 text-[7px] font-semibold">
            <CreditCard className="h-2.5 w-2.5 text-teal-300" aria-hidden="true" />
            Pagar y confirmar
          </span>
          <span className="text-[6px] text-slate-400">Datafast</span>
        </div>
        <p className="mt-1.5 text-center text-[6px] text-slate-400">
          Datos ilustrativos · sin transacciones reales
        </p>
      </div>
    </BrowserFrame>
  );
}

export function CmsDashboardMockup() {
  const rows = [
    { name: "Guía de visas", type: "Infoproducto", state: "Publicado" },
    { name: "Asesoría virtual", type: "Servicio", state: "Activo" },
    { name: "Cliente registrado", type: "Cliente", state: "Verificado" },
  ];

  return (
    <BrowserFrame label="panel administrativo · CMS" className="bg-ink">
      <div className="grid grid-cols-[72px_1fr] bg-ink text-white sm:grid-cols-[92px_1fr]">
        <aside className="border-r border-white/10 bg-white/[0.03] p-2">
          <p className="font-display text-[8px] font-bold text-white">Paola</p>
          <p className="text-[6px] uppercase tracking-wide text-slate-500">
            Admin
          </p>
          <div className="mt-3 space-y-1">
            {[
              { icon: LayoutDashboard, label: "Resumen" },
              { icon: FileText, label: "Productos" },
              { icon: CalendarDays, label: "Agenda" },
              { icon: Users, label: "Clientes" },
              { icon: Mail, label: "Correos" },
            ].map((item, index) => (
              <div
                key={item.label}
                className={`flex items-center gap-1 rounded px-1 py-0.5 text-[6px] ${
                  index === 0
                    ? "bg-blue-600 text-white"
                    : "text-slate-400"
                }`}
              >
                <item.icon className="h-2 w-2" aria-hidden="true" />
                {item.label}
              </div>
            ))}
          </div>
        </aside>

        <div className="p-2.5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[7px] font-bold text-white">Resumen</p>
              <p className="text-[6px] text-slate-500">Datos ilustrativos</p>
            </div>
            <span className="rounded bg-teal-400/15 px-1.5 py-0.5 text-[6px] font-bold text-teal-300">
              En línea
            </span>
          </div>

          <div className="mt-2 grid grid-cols-3 gap-1.5">
            {[
              { label: "Ventas", value: "12" },
              { label: "Reservas", value: "08" },
              { label: "Clientes", value: "34" },
            ].map((kpi) => (
              <div
                key={kpi.label}
                className="rounded-md border border-white/10 bg-white/5 p-1.5"
              >
                <p className="text-[5px] uppercase tracking-wide text-slate-500">
                  {kpi.label}
                </p>
                <p className="text-[10px] font-bold text-white">{kpi.value}</p>
              </div>
            ))}
          </div>

          <div className="mt-2 flex h-12 items-end gap-1 rounded-md border border-white/10 bg-white/5 p-1.5">
            {[35, 55, 40, 70, 52, 82, 64, 90, 72, 96, 78, 88].map(
              (height, index) => (
                <span
                  key={index}
                  className="flex-1 rounded-sm bg-gradient-to-t from-blue-600 to-teal-400"
                  style={{ height: `${height}%` }}
                  aria-hidden="true"
                />
              )
            )}
          </div>

          <div className="mt-2 space-y-1">
            {rows.map((row) => (
              <div
                key={row.name}
                className="grid grid-cols-[1.3fr_0.9fr_0.7fr] items-center gap-1 rounded border border-white/10 px-1.5 py-1 text-[6px]"
              >
                <span className="truncate font-semibold text-slate-200">
                  {row.name}
                </span>
                <span className="truncate text-slate-500">{row.type}</span>
                <span className="flex items-center gap-0.5 text-teal-300">
                  <Check className="h-2 w-2" aria-hidden="true" />
                  {row.state}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}

