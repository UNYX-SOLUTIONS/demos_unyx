import { demoNav, paoContact } from "./demoData";
import { paoLegal } from "./legalData";
import { useSectionReveal } from "./useSectionReveal";

type DemoFooterProps = {
  navHrefPrefix?: string;
  animate?: boolean;
};

export function DemoFooter({
  navHrefPrefix = "",
  animate = false,
}: DemoFooterProps = {}) {
  const reveal = useSectionReveal();
  const signatureReveal = useSectionReveal<HTMLDivElement>();

  return (
    <footer
      ref={animate ? reveal.ref : undefined}
      className={`w-full bg-pao-wine pb-24 pt-16 text-white sm:pb-20 sm:pt-20 lg:pt-24 ${
        animate ? "pao-footer-animated" : ""
      } ${animate && reveal.revealed ? "pao-is-revealed" : ""}`}
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6">
        <div className="pao-footer-top grid grid-cols-1 gap-8 border-b border-pao-ivory/20 pb-8 md:grid-cols-12">
          <div className="pao-footer-brand flex flex-col gap-4 md:col-span-5">
            <p className="font-pao-display text-2xl text-pao-butter">
              Viajes, negocios y una vida llena de posibilidades.
            </p>
            <a
              href={`mailto:${paoContact.email}`}
              className="font-pao-body text-sm text-pao-ivory/80 transition-colors hover:text-pao-butter"
            >
              {paoContact.email}
            </a>
          </div>

          <div className="pao-footer-explore flex flex-col gap-2 md:col-span-3 md:col-start-7">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-pao-butter">
              Explorar
            </span>
            {demoNav
              .filter((item) => item.href !== "#inicio")
              .map((item) => (
                <a
                  key={item.href}
                  href={`${navHrefPrefix}${item.href}`}
                  className="font-pao-body text-base text-pao-ivory transition-colors hover:text-pao-butter"
                >
                  {item.label}
                </a>
              ))}
          </div>

          <div className="pao-footer-connect flex flex-col gap-2 md:col-span-3">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-pao-butter">
              Conectar
            </span>
            <a
              href={paoContact.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="pao-footer-link font-pao-body text-base text-pao-ivory transition-colors hover:text-pao-butter"
            >
              Instagram <span className="pao-footer-link-arrow">↗</span>
            </a>
            <a
              href={paoContact.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="pao-footer-link font-pao-body text-base text-pao-ivory transition-colors hover:text-pao-butter"
            >
              TikTok <span className="pao-footer-link-arrow">↗</span>
            </a>
          </div>
        </div>

        <div
          ref={animate ? signatureReveal.ref : undefined}
          className={`pao-footer-signature py-4 text-center ${
            animate && signatureReveal.revealed ? "pao-is-revealed" : ""
          }`}
        >
          <div className="pao-footer-signature-mask">
            <p className="pao-wordmark pao-footer-signature-reveal w-full font-pao-display text-pao-butter">
              Pao Barzallo.
            </p>
          </div>
        </div>

        <div className="pao-footer-legal flex flex-col items-start justify-between gap-3 border-t border-pao-ivory/15 pt-4 text-sm text-pao-ivory/75 sm:flex-row sm:items-center">
          <span className="font-pao-body">
            © 2026 Pao Barzallo. Todos los derechos reservados | Desarrollado por{" "}
            <a
              href="https://www.unyxsolutions.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-pao-butter underline-offset-4 transition-colors hover:underline"
            >
              UNYX SOLUTIONS
            </a>
          </span>
          <div className="flex items-center gap-6">
            <a
              href={paoLegal.privacy.path}
              className="font-pao-body transition-colors hover:text-pao-butter"
            >
              Políticas de privacidad
            </a>
            <a
              href={paoLegal.terms.path}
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

