import { ArrowLeft } from "lucide-react";

export function DemoBackLink() {
  return (
    <a
      href="/"
      className="fixed bottom-3 left-3 z-[60] inline-flex items-center gap-2 rounded-full border border-pao-wine/15 bg-white/95 px-3.5 py-2 text-[11px] font-bold text-slate-900 shadow-lg backdrop-blur transition-colors hover:text-blue-600 sm:bottom-5 sm:left-5"
    >
      <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
      Volver a la propuesta
      <span className="rounded-full bg-slate-900 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wide text-white">
        Demo
      </span>
    </a>
  );
}
