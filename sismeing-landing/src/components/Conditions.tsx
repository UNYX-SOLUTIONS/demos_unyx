'use client';

import { FileText, Gavel, Scale, AlertCircle } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { siteData } from '@/lib/data';

export function Conditions() {
  const { ref, isVisible } = useScrollAnimation(0.1);
  const conditionsData = siteData.sections.find(s => s.id === 'condiciones')! as any;

  const conditionIcons = [FileText, Gavel, Scale, AlertCircle, FileText, Scale];

  return (
    <section
      id="condiciones"
      ref={ref}
      className="py-20 lg:py-32 bg-sismeing-surface"
      aria-labelledby="condiciones-title"
    >
      <div className="section-container">
        <div className="section-header animate-on-scroll" style={{ animationDelay: isVisible ? '0ms' : '100ms' }}>
          <h2 id="condiciones-title" className="section-title">
            {conditionsData.title}
          </h2>
          <p className="section-subtitle">
            Aspectos clave a considerar antes de formalizar la propuesta
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {conditionsData.items.map((item: string, index: number) => (
            <ConditionCard
              key={index}
              text={item}
              icon={conditionIcons[index % conditionIcons.length]}
              index={index}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ConditionCard({ text, icon: Icon, index, isVisible }: { 
  text: string; 
  icon: React.ComponentType<{ className?: string }>;
  index: number;
  isVisible: boolean;
}) {
  return (
    <article
      className="card p-6 lg:p-8 group relative overflow-hidden before:absolute before:inset-0 before:bg-gradient-to-br before:from-sismeing-primary/5 before:to-sismeing-accent/5 before:opacity-0 group-hover:before:opacity-100 transition-all"
      style={{ animationDelay: `${isVisible ? index * 100 : 200 + index * 100}ms` }}
    >
      <div className="w-12 h-12 rounded-xl bg-sismeing-ice flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-sismeing-primary transition-all">
        <Icon className="w-6 h-6 text-sismeing-primary group-hover:text-white transition-colors" aria-hidden="true" />
      </div>
      <p className="text-sismeing-text leading-relaxed text-sm">{text}</p>
    </article>
  );
}


