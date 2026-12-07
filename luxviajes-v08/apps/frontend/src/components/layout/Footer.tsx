import { BRAND, NAV_ITEMS } from "@/config/site";
import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="border-t border-line bg-white py-10">
      <Container className="flex flex-col gap-7">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-ink font-mono text-[10px] font-semibold text-white">
                UX
              </span>
              <p className="font-display text-sm font-bold text-brand">
                {BRAND.company} <span className="text-line-strong">×</span>{" "}
                <span className="text-primary">{BRAND.client}</span>
              </p>
            </div>
            <p className="mt-3 max-w-xl text-xs leading-relaxed text-muted">
              Propuesta ejecutiva para acompañar el crecimiento de Luxviajes con una operación
              conectada, continuidad tecnológica y una plataforma modular.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium text-muted" aria-label="Enlaces del pie">
            {NAV_ITEMS.map((item) => (
              <a key={item.id} href={item.href} className="transition-colors hover:text-primary">
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex flex-col justify-between gap-2 border-t border-line pt-4 text-[10px] leading-relaxed text-muted-2 sm:flex-row">
          <p>© {new Date().getFullYear()} UNYX Solutions. Documento de trabajo para Luxviajes.</p>
          <p>Valores en USD + IVA. Simulaciones ilustrativas. Sin aceptación contractual automática.</p>
        </div>
      </Container>
    </footer>
  );
}
