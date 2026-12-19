import { CalendarCheck2, ShoppingCart, SlidersHorizontal, Sparkles } from "lucide-react";

import { proposal } from "@/data/proposal";

import { Eyebrow } from "./ui";

const icons = [Sparkles, ShoppingCart, CalendarCheck2, SlidersHorizontal];

export function Vision() {
  return (
    <section id="vision" className="scroll-mt-24 bg-paper py-16 sm:py-20 lg:py-24">
      <div className="mx-auto grid w-full max-w-[1240px] gap-10 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <div>
          <Eyebrow>La visión</Eyebrow>
          <h2 className="mt-3 max-w-[18ch] font-display text-3xl font-bold leading-[1.06] tracking-tight text-slate-950 sm:text-4xl lg:text-[2.85rem]">
            {proposal.vision.title}
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
            {proposal.vision.subtitle}
          </p>

          <div className="mt-7 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
              Objetivo del proyecto
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              {proposal.project.objective}
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-[10px] font-semibold text-amber-700">
              {proposal.project.operation}
            </div>
          </div>

          <div
            className="mt-4 h-56 overflow-hidden rounded-2xl border border-slate-200 bg-sand-200 bg-cover bg-top sm:h-64"
            style={{ backgroundImage: "url('/paola/retrato.jpg')" }}
            role="img"
            aria-label="Paola Barzallo"
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {proposal.vision.items.map((item, index) => {
            const Icon = icons[index] ?? Sparkles;
            return (
              <article
                key={item.title}
                className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-blue-200"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 ring-1 ring-blue-100 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[10px] font-bold text-slate-300">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {item.detail}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
