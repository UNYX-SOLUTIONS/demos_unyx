import { Badge, CheckItem, Eyebrow } from "./ui";
import { CmsDashboardMockup } from "./Mockups";

const controls = [
  "Dashboard básico con resumen de ventas y reservas",
  "Gestión de contenidos principales de la página",
  "Publicación de infoproductos, imágenes, PDFs y precios",
  "Tipos de asesoría, duración, precios y modalidades",
  "Horarios recurrentes, excepciones y fechas bloqueadas",
  "Clientes, historial de ventas, estados de pago y agenda",
  "Parámetros de descarga y datos generales de la plataforma",
];

export function Cms() {
  return (
    <section id="cms" className="scroll-mt-24 bg-paper py-16 sm:py-20 lg:py-24">
      <div className="mx-auto grid w-full max-w-[1240px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
        <div>
          <Eyebrow>El control</Eyebrow>
          <h2 className="mt-3 max-w-[16ch] font-display text-3xl font-bold leading-[1.06] tracking-tight text-slate-950 sm:text-4xl lg:text-[2.85rem]">
            Tú tienes el control
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-slate-600 sm:text-base">
            Un panel administrativo protegido para gestionar tu catálogo, tu
            agenda y tus clientes sin depender de UNYX para cada cambio.
          </p>

          <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
            {controls.map((control) => (
              <CheckItem key={control} className="text-xs">
                {control}
              </CheckItem>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-2">
            <Badge tone="teal">Acceso protegido</Badge>
            <Badge tone="neutral">Contenido editable</Badge>
            <Badge tone="neutral">Agenda configurable</Badge>
          </div>
        </div>

        <div>
          <CmsDashboardMockup />
          <div className="mt-3 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
            <Badge tone="warm">Mockup conceptual · Datos ilustrativos</Badge>
            <p className="text-[10px] leading-relaxed text-slate-500">
              No representa la plataforma final ni cifras reales.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
