'use client';

import { Server, Database, Smartphone, Globe, HardDrive, Lock, ArrowRight, ArrowLeft, ArrowUp, ArrowDown } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { siteData } from '@/lib/data';

export function Solution() {
  const { ref, isVisible } = useScrollAnimation(0.1);
  const solutionData = siteData.sections.find(s => s.id === 'solucion')! as any;

  const architectureItems = [
    { icon: Smartphone, label: 'App móvil Flutter', desc: 'Android nativo', color: 'sismeing-primary' },
    { icon: Globe, label: 'Web React/Next.js', desc: 'Dashboard admin', color: 'sismeing-accent' },
    { icon: Server, label: 'API centralizada', desc: 'Node.js / TypeScript', color: 'sismeing-navy' },
    { icon: Database, label: 'PostgreSQL', desc: 'Datos relacionales', color: 'sismeing-primary' },
    { icon: HardDrive, label: 'Almacenamiento seguro', desc: 'Evidencias y fotos', color: 'sismeing-accent' },
    { icon: Lock, label: 'Seguridad HTTPS', desc: 'Respaldos + correo', color: 'sismeing-navy' },
  ];

  return (
    <section
      id="solucion"
      ref={ref}
      className="py-20 lg:py-32 bg-sismeing-surface"
      aria-labelledby="solucion-title"
    >
      <div className="section-container">
        <div className="section-header animate-on-scroll" style={{ animationDelay: isVisible ? '0ms' : '100ms' }}>
          <h2 id="solucion-title" className="section-title">
            {solutionData.title}
          </h2>
          <p className="section-subtitle">
            {solutionData.description}
          </p>
        </div>

        <div className="relative animate-on-scroll" style={{ animationDelay: '200ms' }}>
          <div className="relative z-10">
            <ArchitectureDiagram items={architectureItems} />
          </div>
          
          <div className="absolute inset-0 -z-10 opacity-30" aria-hidden="true">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gradient-to-r from-sismeing-primary/20 to-sismeing-accent/20 blur-3xl" />
          </div>
        </div>

        <div className="mt-16 animate-on-scroll" style={{ animationDelay: '400ms' }}>
          <div className="bg-white rounded-2xl p-6 lg:p-8 border border-sismeing-ice/50">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-sismeing-ice flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-sismeing-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.734-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <div>
                <h3 className="font-heading font-semibold text-sismeing-navy mb-2">Arquitectura propuesta</h3>
                <p className="text-sismeing-text text-sm mb-3">
                  {solutionData.note}
                </p>
                <ul className="grid sm:grid-cols-2 gap-3 text-sm text-sismeing-muted">
                  {solutionData.architecture.map((item: string, i: number) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-sismeing-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ArchitectureDiagram({ items }: { items: Array<{ icon: React.ComponentType<{ className?: string }>; label: string; desc: string; color: string }> }) {
  return (
    <div className="relative">
      <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none" viewBox="0 0 800 400" preserveAspectRatio="none">
        <defs>
          <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="#BAE6FD" />
          </marker>
        </defs>
        
        <path
          d="M100 200 L300 200"
          stroke="#BAE6FD"
          strokeWidth="2"
          strokeDasharray="8,4"
          marker-end="url(#arrowhead)"
          fill="none"
        />
        <path
          d="M500 200 L700 200"
          stroke="#BAE6FD"
          strokeWidth="2"
          strokeDasharray="8,4"
          marker-end="url(#arrowhead)"
          fill="none"
        />
        <path
          d="M400 100 L400 180"
          stroke="#BAE6FD"
          strokeWidth="2"
          strokeDasharray="8,4"
          fill="none"
        />
        <path
          d="M400 220 L400 300"
          stroke="#BAE6FD"
          strokeWidth="2"
          strokeDasharray="8,4"
          fill="none"
        />
        
        <circle cx="400" cy="200" r="60" fill="none" stroke="#BAE6FD" strokeWidth="2" strokeDasharray="8,4" />
      </svg>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {items.map((item: any, index: number) => (
          <ArchitectureCard key={index} {...item} position={index} />
        ))}
      </div>
    </div>
  );
}

function ArchitectureCard({ icon: Icon, label, desc, color, position }: { 
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  desc: string;
  color: string;
  position: number;
}) {
  return (
    <div className="relative group">
      <div className="card p-6 lg:p-8 h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
        <div className={`w-14 h-14 rounded-xl bg-${color}/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
          <Icon className={`w-7 h-7 text-${color}`} aria-hidden="true" />
        </div>
        <h3 className="font-heading font-semibold text-sismeing-navy mb-1">{label}</h3>
        <p className="text-sm text-sismeing-muted">{desc}</p>
      </div>
      
      {position === 0 && (
        <ArrowRight className="absolute right-[-24px] top-1/2 -translate-y-1/2 w-8 h-8 text-sismeing-ice hidden lg:block animate-pulse" aria-hidden="true" />
      )}
      {position === 1 && (
        <ArrowRight className="absolute right-[-24px] top-1/2 -translate-y-1/2 w-8 h-8 text-sismeing-ice hidden lg:block animate-pulse" style={{ animationDelay: '200ms' }} aria-hidden="true" />
      )}
      {position === 4 && (
        <ArrowLeft className="absolute left-[-24px] top-1/2 -translate-y-1/2 w-8 h-8 text-sismeing-ice hidden lg:block animate-pulse" style={{ animationDelay: '400ms' }} aria-hidden="true" />
      )}
      {position === 5 && (
        <ArrowLeft className="absolute left-[-24px] top-1/2 -translate-y-1/2 w-8 h-8 text-sismeing-ice hidden lg:block animate-pulse" style={{ animationDelay: '600ms' }} aria-hidden="true" />
      )}
    </div>
  );
}


