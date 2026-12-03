'use client';

import { useState } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { siteData } from '@/lib/data';
import { iconMap } from '@/lib/icons';

export function Features() {
  const { ref, isVisible } = useScrollAnimation(0.1);
  const featuresData = siteData.sections.find(s => s.id === 'funcionalidades')! as any;
  const [expandedModule, setExpandedModule] = useState<string | null>(null);

  const toggleModule = (moduleName: string) => {
    setExpandedModule(prev => prev === moduleName ? null : moduleName);
  };

  return (
    <section
      id="funcionalidades"
      ref={ref}
      className="py-20 lg:py-32 bg-white"
      aria-labelledby="funcionalidades-title"
    >
      <div className="section-container">
        <div className="section-header animate-on-scroll" style={{ animationDelay: isVisible ? '0ms' : '100ms' }}>
          <h2 id="funcionalidades-title" className="section-title">
            {featuresData.title}
          </h2>
          <p className="section-subtitle">
            Módulos diseñados para cubrir cada aspecto de su operación técnica y administrativa
          </p>
        </div>

        <div className="space-y-6" role="list" aria-label="Módulos funcionales">
          {featuresData.modules.map((module: any, index: number) => (
            <ModuleCard
              key={module.name}
              module={module}
              index={index}
              isExpanded={expandedModule === module.name}
              onToggle={() => toggleModule(module.name)}
              isVisible={isVisible}
            />
          ))}
        </div>

        <div className="mt-16 animate-on-scroll" style={{ animationDelay: '400ms' }}>
          <div className="bg-sismeing-surface rounded-2xl p-8 lg:p-12 text-center">
            <h3 className="font-heading text-2xl lg:text-3xl text-sismeing-navy mb-4">
              ¿Necesita una funcionalidad específica?
            </h3>
            <p className="text-sismeing-text max-w-2xl mx-auto mb-6 leading-relaxed">
              Las integraciones y funcionalidades no descritas se cotizan por separado. Estamos abiertos a evaluar sus necesidades particulares.
            </p>
            <a
              href="#contacto"
              className="btn-primary inline-flex items-center gap-2"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contacto')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Consultar alcance adicional
              <ChevronDown className="w-5 h-5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ModuleCard({ 
  module, 
  index, 
  isExpanded, 
  onToggle, 
  isVisible 
}: { 
  module: { name: string; icon: string; features: string[] };
  index: number;
  isExpanded: boolean;
  onToggle: () => void;
  isVisible: boolean;
}) {
  const Icon = iconMap[module.icon as keyof typeof iconMap] || iconMap.smartphone;

  return (
    <article
      className={`card overflow-hidden animate-on-scroll ${isExpanded ? 'ring-2 ring-sismeing-accent/30' : ''}`}
      style={{ animationDelay: `${isVisible ? index * 100 : 200 + index * 100}ms` }}
      role="listitem"
    >
      <button
        onClick={onToggle}
        className="w-full p-6 lg:p-8 flex items-start gap-4 text-left focus:outline-none focus:ring-2 focus:ring-sismeing-accent focus:ring-offset-2"
        aria-expanded={isExpanded}
        aria-controls={`module-${module.name.replace(/\s+/g, '-').toLowerCase()}`}
      >
        <div className={`w-12 h-12 rounded-xl bg-sismeing-ice flex items-center justify-center flex-shrink-0 transition-colors ${isExpanded ? 'bg-sismeing-primary' : ''}`}>
          <Icon className={`w-6 h-6 transition-colors ${isExpanded ? 'text-white' : 'text-sismeing-primary'}`} aria-hidden="true" />
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="font-heading text-xl text-sismeing-navy mb-2">{module.name}</h3>
          <p className="text-sismeing-muted text-sm">
            {module.features.length} funcionalidades clave
          </p>
        </div>

        <ChevronDown
          className={`w-6 h-6 text-sismeing-muted flex-shrink-0 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      <div
        id={`module-${module.name.replace(/\s+/g, '-').toLowerCase()}`}
        className={`overflow-hidden transition-all duration-300 ease-in-out ${isExpanded ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
        role="region"
        aria-label={`Detalles de ${module.name}`}
      >
        <div className="px-6 pb-6 lg:px-8 lg:pb-8 border-t border-sismeing-ice/50 pt-6">
          <ul className="space-y-3" role="list">
            {module.features.map((feature: string, featureIndex: number) => (
              <li key={featureIndex} className="flex items-start gap-3 animate-on-scroll" style={{ animationDelay: `${featureIndex * 50}ms` }}>
                <Check className="w-5 h-5 text-sismeing-accent flex-shrink-0 mt-0.5" aria-hidden="true" />
                <span className="text-sismeing-text text-sm leading-relaxed">{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}


