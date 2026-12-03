'use client';

import { Calendar, Clock, CheckCircle, ArrowRight } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { siteData } from '@/lib/data';

export function Implementation() {
  const { ref, isVisible } = useScrollAnimation(0.1);
  const implData = siteData.sections.find(s => s.id === 'implementacion')! as any;

  return (
    <section
      id="implementacion"
      ref={ref}
      className="py-20 lg:py-32 bg-sismeing-surface"
      aria-labelledby="implementacion-title"
    >
      <div className="section-container">
        <div className="section-header animate-on-scroll" style={{ animationDelay: isVisible ? '0ms' : '100ms' }}>
          <h2 id="implementacion-title" className="section-title">
            {implData.title}
          </h2>
          <p className="section-subtitle">
            Cronograma estimado de {implData.estimated_weeks.min} a {implData.estimated_weeks.max} semanas con hitos claros y entrega por fases
          </p>
        </div>

        <div className="relative animate-on-scroll" style={{ animationDelay: '200ms' }}>
          <div className="relative">
            <Timeline phases={implData.phases} />
          </div>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-6 animate-on-scroll" style={{ animationDelay: '300ms' }}>
          <div className="card p-6 lg:p-8 text-center">
            <div className="w-14 h-14 rounded-xl bg-sismeing-ice flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-7 h-7 text-sismeing-primary" aria-hidden="true" />
            </div>
            <h3 className="font-heading text-xl text-sismeing-navy mb-2">Duración total</h3>
            <p className="text-3xl font-heading font-bold text-sismeing-primary">{implData.estimated_weeks.min}-{implData.estimated_weeks.max} semanas</p>
          </div>
          
          <div className="card p-6 lg:p-8 text-center">
            <div className="w-14 h-14 rounded-xl bg-sismeing-ice flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-7 h-7 text-sismeing-primary" aria-hidden="true" />
            </div>
            <h3 className="font-heading text-xl text-sismeing-navy mb-2">Fases de entrega</h3>
            <p className="text-3xl font-heading font-bold text-sismeing-primary">{implData.phases.length}</p>
          </div>
          
          <div className="card p-6 lg:p-8 text-center">
            <div className="w-14 h-14 rounded-xl bg-sismeing-ice flex items-center justify-center mx-auto mb-4">
              <Clock className="w-7 h-7 text-sismeing-primary" aria-hidden="true" />
            </div>
            <h3 className="font-heading text-xl text-sismeing-navy mb-2">Sistema actual</h3>
            <p className="text-sismeing-text">Operativo durante la migración</p>
          </div>
        </div>

        <div className="mt-12 animate-on-scroll" style={{ animationDelay: '400ms' }}>
          <div className="bg-white rounded-2xl p-6 lg:p-8 border border-sismeing-ice/50">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-sismeing-ice flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-sismeing-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="font-heading font-semibold text-sismeing-navy mb-2">Nota importante</h3>
                <p className="text-sismeing-text text-sm leading-relaxed">
                  {implData.note}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Timeline({ phases }: { phases: string[] }) {
  return (
    <div className="relative">
      <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-sismeing-primary to-sismeing-accent" aria-hidden="true" />
      
      <div className="space-y-10 lg:space-y-12">
        {phases.map((phase, index) => (
          <div key={index} className="relative flex gap-6">
            <div className="relative flex-shrink-0 w-16 h-16 lg:w-20 lg:h-20 flex items-center justify-center z-10">
              <div className="relative w-full h-full">
                <div 
                  className="absolute inset-0 rounded-full border-4 border-sismeing-ice/50 flex items-center justify-center"
                  aria-hidden="true"
                >
                  <div className="w-6 h-6 lg:w-8 lg:h-8 rounded-full bg-white border-4 border-sismeing-primary flex items-center justify-center">
                    <span className="text-sm lg:text-base font-heading font-bold text-sismeing-primary">{index + 1}</span>
                  </div>
                </div>
                <div className="absolute inset-0 rounded-full animate-pulse bg-sismeing-primary/20" style={{ animationDelay: `${index * 200}ms` }} aria-hidden="true" />
              </div>
            </div>
            
            <div className="flex-1 pt-2 lg:pt-4">
              <div className="card p-6 lg:p-8 group relative overflow-hidden before:absolute before:inset-0 before:bg-gradient-to-r before:from-sismeing-primary/5 before:to-transparent before:opacity-0 group-hover:before:opacity-100 transition-all">
                <h3 className="font-heading text-lg lg:text-xl text-sismeing-navy mb-2">{phase}</h3>
                <p className="text-sismeing-muted text-sm">
                  Fase {index + 1} de {phases.length} · Entregables validados con el cliente
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


