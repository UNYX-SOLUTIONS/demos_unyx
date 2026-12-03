'use client';

import { ArrowRight, CheckCircle, XCircle } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { siteData } from '@/lib/data';

export function Evolution() {
  const { ref, isVisible } = useScrollAnimation(0.1);
  const evolutionData = siteData.sections.find(s => s.id === 'evolucion')! as any;

  return (
    <section
      id="evolucion"
      ref={ref}
      className="py-20 lg:py-32 bg-white"
      aria-labelledby="evolucion-title"
    >
      <div className="section-container">
        <div className="section-header animate-on-scroll" style={{ animationDelay: isVisible ? '0ms' : '100ms' }}>
          <h2 id="evolucion-title" className="section-title">
            {evolutionData.title}
          </h2>
          <p className="section-subtitle">
            {evolutionData.description}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          <div className="animate-on-scroll" style={{ animationDelay: '200ms' }}>
            <h3 className="text-lg font-heading font-semibold text-sismeing-muted mb-6 flex items-center gap-2">
              <XCircle className="w-5 h-5 text-red-400" aria-hidden="true" />
              Situación actual
            </h3>
            <div className="space-y-4">
              {evolutionData.comparison.map((item: any, index: number) => (
                <div
                  key={index}
                  className="card p-6 group relative overflow-hidden border-l-4 border-l-red-300/60 bg-red-50/30"
                >
                  <p className="text-sismeing-text font-medium">{item.current}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="animate-on-scroll" style={{ animationDelay: '300ms' }}>
            <h3 className="text-lg font-heading font-semibold text-sismeing-primary mb-6 flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-sismeing-accent" aria-hidden="true" />
              Futuro con SISMEING 2.0
            </h3>
            <div className="space-y-4">
              {evolutionData.comparison.map((item: any, index: number) => (
                <div
                  key={index}
                  className="card p-6 group relative overflow-hidden border-l-4 border-l-sismeing-accent bg-sismeing-ice/20"
                >
                  <p className="text-sismeing-navy font-medium">{item.future}</p>
                  <ArrowRight className="absolute right-6 top-1/2 -translate-y-1/2 w-5 h-5 text-sismeing-accent opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" aria-hidden="true" />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 animate-on-scroll" style={{ animationDelay: '400ms' }}>
          <div className="bg-sismeing-surface rounded-2xl p-8 lg:p-12 text-center">
            <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white border border-sismeing-ice/50 shadow-sm mb-6">
              <svg className="w-6 h-6 text-sismeing-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <span className="font-heading font-medium text-sismeing-navy">8 años de historia compartida</span>
            </div>
            <p className="text-sismeing-text max-w-2xl mx-auto leading-relaxed">
              Conocemos su operación, sus procesos y sus desafíos. Esta propuesta no parte de cero: evoluciona lo que ya funciona y transforma lo que limita su crecimiento.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}