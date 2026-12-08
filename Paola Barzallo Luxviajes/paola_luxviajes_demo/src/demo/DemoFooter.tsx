import { demoNav } from "./demoData";

export function DemoFooter() {
  return (
    <footer
      id="contacto"
      className="w-full scroll-mt-20 bg-pao-wine pb-24 pt-16 text-white sm:pb-20 sm:pt-20 lg:pt-24"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6">
        <div className="grid grid-cols-1 gap-8 border-b border-pao-ivory/20 pb-8 md:grid-cols-12">
          <div className="flex flex-col gap-4 md:col-span-5">
            <p className="font-pao-display text-2xl text-pao-butter">
              Viajes, negocios y una vida llena de posibilidades.
            </p>
            <a
              href="mailto:hola@paobarzallo.com"
              className="font-pao-body text-sm text-pao-ivory/80 transition-colors hover:text-pao-butter"
            >
              hola@paobarzallo.com
            </a>
          </div>

          <div className="flex flex-col gap-2 md:col-span-3 md:col-start-7">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-pao-butter">
              Explorar
            </span>
            {demoNav
              .filter((item) => item.href !== "#inicio")
              .map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="font-pao-body text-base text-pao-ivory transition-colors hover:text-pao-butter"
                >
                  {item.label}
                </a>
              ))}
          </div>

          <div className="flex flex-col gap-2 md:col-span-3">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-pao-butter">
              Conectar
            </span>
            <a
              href="#instagram"
              className="font-pao-body text-base text-pao-ivory transition-colors hover:text-pao-butter"
            >
              Instagram ↗
            </a>
            <a
              href="#tiktok"
              className="font-pao-body text-base text-pao-ivory transition-colors hover:text-pao-butter"
            >
              TikTok ↗
            </a>
          </div>
        </div>

        <div className="py-4 text-center">
          <p className="pao-wordmark w-full font-pao-display text-pao-butter">
            Pao Barzallo.
          </p>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-pao-ivory/15 pt-4 text-sm text-pao-ivory/75 sm:flex-row sm:items-center">
          <span className="font-pao-body">
            © 2026 Pao Barzallo. Todos los derechos reservados.
          </span>
          <div className="flex items-center gap-6">
            <a
              href="#privacidad"
              className="font-pao-body transition-colors hover:text-pao-butter"
            >
              Políticas de privacidad
            </a>
            <a
              href="#terminos"
              className="font-pao-body transition-colors hover:text-pao-butter"
            >
              Términos y condiciones
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
