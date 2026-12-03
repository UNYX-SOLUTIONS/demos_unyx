'use client';

import { useState } from 'react';
import { Check, X, ChevronDown, ChevronUp, Calculator, CreditCard, ArrowRight, Shield, FileCode, Server, LifeBuoy } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { siteData } from '@/lib/data';

export function Investment() {
  const { ref, isVisible } = useScrollAnimation(0.1);
  const invData = siteData.sections.find(s => s.id === 'inversion')! as any;
  const [showBreakdown, setShowBreakdown] = useState(false);
  const [showComparison, setShowComparison] = useState(false);
  const [selectedOption, setSelectedOption] = useState<'A' | 'B' | null>(null);

  const optionA = invData.options.find((o: any) => o.id === 'A')!;
  const optionB = invData.options.find((o: any) => o.id === 'B')!;

  const handleSelect = (optionId: 'A' | 'B') => {
    setSelectedOption(optionId);
    // Scroll to contact or show summary modal
    document.querySelector('#contacto')?.scrollIntoView({ behavior: 'smooth' });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <section
      id="inversion"
      ref={ref}
      className="py-20 lg:py-32 bg-white"
      aria-labelledby="inversion-title"
    >
      <div className="section-container">
        <div className="section-header animate-on-scroll" style={{ animationDelay: isVisible ? '0ms' : '100ms' }}>
          <h2 id="inversion-title" className="section-title">
            {invData.title}
          </h2>
          <p className="section-subtitle">
            {invData.description}
          </p>
          <p className="text-sm text-sismeing-muted mt-4">
            {invData.tax_note}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 mb-16 animate-on-scroll" style={{ animationDelay: '200ms' }}>
          <OptionCard
            option={optionA}
            isSelected={selectedOption === 'A'}
            onSelect={() => handleSelect('A')}
            formatCurrency={formatCurrency}
            showBreakdown={showBreakdown}
            onToggleBreakdown={() => setShowBreakdown(!showBreakdown)}
          />
          
          <OptionCard
            option={optionB}
            isSelected={selectedOption === 'B'}
            onSelect={() => handleSelect('B')}
            formatCurrency={formatCurrency}
            isOptionB={true}
          />
        </div>

        <div className="mb-16 animate-on-scroll" style={{ animationDelay: '300ms' }}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setShowComparison(!showComparison)}
              className="btn-secondary w-full sm:w-auto"
            >
              <Calculator className="w-5 h-5" aria-hidden="true" />
              {showComparison ? 'Ocultar' : 'Mostrar'} comparación 5 años
            </button>
            <button
              onClick={() => setShowBreakdown(!showBreakdown)}
              className="btn-secondary w-full sm:w-auto"
            >
              <FileCode className="w-5 h-5" aria-hidden="true" />
              {showBreakdown ? 'Ocultar' : 'Ver'} desglose desarrollo a medida
            </button>
          </div>
        </div>

        {showComparison && (
          <ComparisonTable
            comparison={invData.comparison}
            formatCurrency={formatCurrency}
          />
        )}

        {showBreakdown && (
          <BreakdownTable
            breakdown={optionA.breakdown}
            total={optionA.price}
            formatCurrency={formatCurrency}
          />
        )}
      </div>
    </section>
  );
}

function OptionCard({ 
  option, 
  isSelected, 
  onSelect, 
  formatCurrency, 
  showBreakdown,
  onToggleBreakdown,
  isOptionB = false 
}: { 
  option: { id: string; name: string; subtitle: string; price?: number; billing?: string; setup?: number; monthly?: number; minimum_months?: number; billing_start?: string; minimum_total?: number; breakdown?: Array<{ item: string; amount: number }>; payment_schedule?: Array<{ milestone: string; percent: number; amount: number }>; includes: string[]; optional?: string; conditions?: string[]; cta: string };
  isSelected: boolean;
  onSelect: () => void;
  formatCurrency: (amount: number) => string;
  showBreakdown?: boolean;
  onToggleBreakdown?: () => void;
  isOptionB?: boolean;
}) {
  const isA = option.id === 'A';

  return (
    <article className={`relative card p-6 lg:p-8 h-full transition-all ${isSelected ? 'ring-2 ring-sismeing-primary shadow-xl' : ''}`}>
      {isOptionB && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-sismeing-accent text-white text-sm font-medium rounded-full shadow-lg">
          Menor inversión inicial
        </div>
      )}

      <div className="mb-6">
        <h3 className="font-heading text-2xl text-sismeing-navy mb-1">{option.name}</h3>
        <p className="text-sismeing-muted">{option.subtitle}</p>
      </div>

      <div className="mb-6 p-6 bg-sismeing-surface/50 rounded-xl border border-sismeing-ice/50">
        {isA ? (
          <>
            <p className="text-4xl lg:text-5xl font-heading font-bold text-sismeing-primary">
              {formatCurrency(option.price as number)}
            </p>
            <p className="text-sismeing-muted mt-1">{option.billing}</p>
          </>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="bg-white rounded-lg p-4 border border-sismeing-ice/50">
                <p className="text-xs text-sismeing-muted uppercase tracking-wide">Implementación</p>
                <p className="text-2xl font-heading font-bold text-sismeing-primary">{formatCurrency(option.setup as number)}</p>
              </div>
              <div className="bg-white rounded-lg p-4 border border-sismeing-ice/50">
                <p className="text-xs text-sismeing-muted uppercase tracking-wide">Mensual</p>
                <p className="text-2xl font-heading font-bold text-sismeing-primary">{formatCurrency(option.monthly as number)}/mes</p>
              </div>
            </div>
            <div className="text-sm text-sismeing-muted space-y-1">
              <p>Permanencia mínima: {option.minimum_months} meses</p>
              <p>Total mínimo: {formatCurrency(option.minimum_total as number)}</p>
              <p>Facturación desde: {option.billing_start}</p>
            </div>
          </>
        )}
      </div>

      <div className="space-y-3 mb-6">
        {option.includes.map((item: string, index: number) => (
          <div key={index} className="flex items-start gap-3 text-sm">
            <Check className="w-5 h-5 text-sismeing-accent flex-shrink-0 mt-0.5" aria-hidden="true" />
            <span className="text-sismeing-text">{item}</span>
          </div>
        ))}
      </div>

      {isA && option.optional && (
        <div className="mb-6 p-4 bg-sismeing-ice/30 rounded-xl border border-sismeing-ice/50">
          <p className="text-sm text-sismeing-text">
            <span className="font-medium">Opcional:</span> {option.optional}
          </p>
        </div>
      )}

      {isOptionB && option.conditions && (
        <div className="mb-6 space-y-2">
          <p className="text-xs font-medium text-sismeing-muted uppercase tracking-wide">Condiciones</p>
          {option.conditions.map((condition: string, index: number) => (
            <div key={index} className="flex items-start gap-2 text-sm">
              <X className="w-4 h-4 text-sismeing-muted/60 flex-shrink-0 mt-0.5" aria-hidden="true" />
              <span className="text-sismeing-text">{condition}</span>
            </div>
          ))}
        </div>
      )}

      <button
        onClick={onSelect}
        className={`w-full ${isSelected ? 'btn-primary' : 'btn-secondary'}`}
        disabled={isSelected}
      >
        {isSelected ? (
          <>
            <Shield className="w-5 h-5" aria-hidden="true" />
            Seleccionado
          </>
        ) : (
          <>
            {option.cta}
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </>
        )}
      </button>

      {isA && showBreakdown && onToggleBreakdown && (
        <button
          onClick={onToggleBreakdown}
          className="w-full mt-4 text-center text-sm text-sismeing-accent hover:underline flex items-center justify-center gap-1"
        >
          <ChevronUp className="w-4 h-4" aria-hidden="true" />
          Ocultar desglose
        </button>
      )}
    </article>
  );
}

function ComparisonTable({ comparison, formatCurrency }: { 
  comparison: { columns: string[]; rows: Array<{ period: string; A: number; B: number }>; note: string };
  formatCurrency: (amount: number) => string;
}) {
  return (
    <div className="card overflow-hidden">
      <div className="p-6 lg:p-8 border-b border-sismeing-ice/50">
        <h3 className="font-heading text-xl text-sismeing-navy mb-1">Comparativa acumulada 5 años</h3>
        <p className="text-sm text-sismeing-muted">{comparison.note}</p>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full" role="table">
          <thead>
            <tr className="bg-sismeing-surface/50">
              {comparison.columns.map((col, index) => (
                <th key={index} className="px-4 py-3 text-left text-sm font-medium text-sismeing-muted uppercase tracking-wide">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {comparison.rows.map((row, rowIndex) => (
              <tr key={rowIndex} className={`border-t border-sismeing-ice/50 ${rowIndex % 2 === 0 ? 'bg-white' : 'bg-sismeing-surface/30'}`}>
                <td className="px-4 py-3 font-medium text-sismeing-navy">{row.period}</td>
                <td className="px-4 py-3 text-sismeing-text">{formatCurrency(row.A)}</td>
                <td className="px-4 py-3 text-sismeing-text">{formatCurrency(row.B)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function BreakdownTable({ breakdown, total, formatCurrency }: { 
  breakdown: Array<{ item: string; amount: number }>;
  total: number;
  formatCurrency: (amount: number) => string;
}) {
  return (
    <div className="card overflow-hidden">
      <div className="p-6 lg:p-8 border-b border-sismeing-ice/50 flex items-center justify-between">
        <h3 className="font-heading text-xl text-sismeing-navy">Desglose desarrollo a medida</h3>
        <div className="text-right">
          <p className="text-sm text-sismeing-muted">Total</p>
          <p className="text-2xl font-heading font-bold text-sismeing-primary">{formatCurrency(total)}</p>
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full" role="table">
          <thead>
            <tr className="bg-sismeing-surface/50">
              <th className="px-4 py-3 text-left text-sm font-medium text-sismeing-muted uppercase tracking-wide">Concepto</th>
              <th className="px-4 py-3 text-right text-sm font-medium text-sismeing-muted uppercase tracking-wide">Inversión</th>
            </tr>
          </thead>
          <tbody>
            {breakdown.map((item: any, index: number) => (
              <tr key={index} className={`border-t border-sismeing-ice/50 ${index % 2 === 0 ? 'bg-white' : 'bg-sismeing-surface/30'}`}>
                <td className="px-4 py-3 text-sismeing-text">{item.item}</td>
                <td className="px-4 py-3 text-right font-medium text-sismeing-navy">{formatCurrency(item.amount)}</td>
              </tr>
            ))}
            <tr className="bg-sismeing-primary/5 border-t-2 border-sismeing-primary">
              <td className="px-4 py-3 font-heading font-semibold text-sismeing-navy">TOTAL</td>
              <td className="px-4 py-3 text-right font-heading font-bold text-sismeing-primary">{formatCurrency(total)}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="p-6 lg:p-8 border-t border-sismeing-ice/50">
        <h4 className="font-heading font-medium text-sismeing-navy mb-3">Cronograma de pagos</h4>
        <div className="space-y-2">
          {[
            { milestone: 'Inicio', percent: 30, amount: 1800 },
            { milestone: 'Avance acordado', percent: 30, amount: 1800 },
            { milestone: 'Entrega', percent: 40, amount: 2400 },
          ].map((payment, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-sismeing-surface/50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-sismeing-primary flex items-center justify-center text-white text-sm font-heading font-bold">
                  {index + 1}
                </div>
                <div>
                  <p className="font-medium text-sismeing-navy">{payment.milestone}</p>
                  <p className="text-xs text-sismeing-muted">{payment.percent}% del total</p>
                </div>
              </div>
              <p className="font-heading font-bold text-sismeing-primary">{formatCurrency(payment.amount)}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


