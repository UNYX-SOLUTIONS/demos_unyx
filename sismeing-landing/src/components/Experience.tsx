'use client';

import { useState } from 'react';
import { Smartphone, Monitor, Cpu, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { siteData } from '@/lib/data';

export function Experience() {
  const { ref, isVisible } = useScrollAnimation(0.1);
  const experienceData = siteData.sections.find(s => s.id === 'experiencia')! as any;
  const [activeView, setActiveView] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalView, setModalView] = useState(0);

  const views = [
    {
      icon: Smartphone,
      label: 'App Técnico',
      component: <MobileAppMockup />,
    },
    {
      icon: Monitor,
      label: 'Panel Admin',
      component: <AdminDashboardMockup />,
    },
    {
      icon: Cpu,
      label: 'Ficha Equipo',
      component: <EquipmentDetailMockup />,
    },
  ];

  const nextView = () => setActiveView((prev) => (prev + 1) % views.length);
  const prevView = () => setActiveView((prev) => (prev - 1 + views.length) % views.length);

  const openModal = (index: number) => {
    setModalView(index);
    setIsModalOpen(true);
  };

  return (
    <section
      id="experiencia"
      ref={ref}
      className="py-20 lg:py-32 bg-sismeing-surface"
      aria-labelledby="experiencia-title"
    >
      <div className="section-container">
        <div className="section-header animate-on-scroll" style={{ animationDelay: isVisible ? '0ms' : '100ms' }}>
          <h2 id="experiencia-title" className="section-title">
            {experienceData.title}
          </h2>
          <p className="section-subtitle">
            {experienceData.visuals[activeView].description}
          </p>
        </div>

        <div className="relative animate-on-scroll" style={{ animationDelay: '200ms' }}>
          <div className="aspect-[4/3] lg:aspect-[16/10] max-w-5xl mx-auto rounded-2xl overflow-hidden bg-white shadow-2xl border border-sismeing-ice/50 relative">
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
              <div className="flex items-center gap-2 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2 shadow-lg">
                {views.map((view, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveView(index)}
                    className={`p-2 rounded-lg transition-all ${
                      index === activeView
                        ? 'bg-sismeing-primary text-white shadow-md'
                        : 'text-sismeing-muted hover:text-sismeing-primary hover:bg-sismeing-ice/50'
                    }`}
                    aria-label={view.label}
                    aria-pressed={index === activeView}
                  >
                    <view.icon className="w-5 h-5" aria-hidden="true" />
                  </button>
                ))}
              </div>
              <button
                onClick={() => openModal(activeView)}
                className="p-2 bg-white/90 backdrop-blur-sm rounded-lg text-sismeing-muted hover:text-sismeing-primary hover:bg-sismeing-ice/50 transition-colors shadow-lg"
                aria-label="Ver en pantalla completa"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                </svg>
              </button>
            </div>

            <div className="w-full h-full relative">
              {views[activeView].component}
            </div>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              <button
                onClick={prevView}
                className="p-2 bg-white/90 backdrop-blur-sm rounded-full text-sismeing-muted hover:text-sismeing-primary hover:bg-sismeing-ice/50 transition-colors shadow-lg"
                aria-label="Vista anterior"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <div className="flex items-center gap-1.5">
                {views.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveView(index)}
                    className={`w-2.5 h-2.5 rounded-full transition-all ${
                      index === activeView
                        ? 'bg-sismeing-primary w-6'
                        : 'bg-sismeing-ice/50 hover:bg-sismeing-accent/50'
                    }`}
                    aria-label={`Ir a ${views[index].label}`}
                    aria-current={index === activeView ? 'true' : 'false'}
                  />
                ))}
              </div>
              <button
                onClick={nextView}
                className="p-2 bg-white/90 backdrop-blur-sm rounded-full text-sismeing-muted hover:text-sismeing-primary hover:bg-sismeing-ice/50 transition-colors shadow-lg"
                aria-label="Vista siguiente"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 animate-on-scroll" style={{ animationDelay: '400ms' }}>
          <p className="text-center text-sm text-sismeing-muted">
            {experienceData.disclaimer}
          </p>
        </div>
      </div>

      {isModalOpen && (
        <ModalView
          view={views[modalView]}
          onClose={() => setIsModalOpen(false)}
          onPrev={() => setModalView((prev) => (prev - 1 + views.length) % views.length)}
          onNext={() => setModalView((prev) => (prev + 1) % views.length)}
        />
      )}
    </section>
  );
}

function MobileAppMockup() {
  return (
    <div className="w-full h-full flex items-center justify-center p-8">
      <div className="relative w-full max-w-xs h-full pb-12">
        <div className="bg-sismeing-navy rounded-[32px] p-1.5 shadow-2xl h-full">
          <div className="bg-white rounded-[28px] overflow-hidden h-full flex flex-col">
            <div className="bg-sismeing-primary px-4 py-3 flex items-center justify-between">
              <h3 className="font-heading font-semibold text-white text-sm">SISMEING Técnico</h3>
              <div className="flex gap-1">
                <span className="w-2 h-2 rounded-full bg-green-500" />
                <span className="w-2 h-2 rounded-full bg-yellow-500" />
                <span className="w-2 h-2 rounded-full bg-red-500" />
              </div>
            </div>
            
            <div className="flex-1 p-4 overflow-y-auto space-y-4">
              <MockupCard title="Visitas asignadas hoy" count="5" icon="clipboard" />
              <MockupCard title="Mantenimientos pendientes" count="3" icon="wrench" />
              <MockupCard title="Instalaciones programadas" count="2" icon="plus" />
              
              <div className="pt-4 border-t border-sismeing-ice/50">
                <h4 className="font-medium text-sismeing-navy mb-3">Reporte reciente #VT-2024-0142</h4>
                <div className="space-y-2 text-sm">
                  <MockupDetail label="Cliente" value="Hospital Central Quito" />
                  <MockupDetail label="Equipo" value="VRF-04 Daikin VRV IV" />
                  <MockupDetail label="Estado" value="En curso" badge="active" />
                  <MockupDetail label="Sincronización" value="Completada 10:42" badge="synced" />
                </div>
              </div>
            </div>
            
            <div className="px-4 py-3 border-t border-sismeing-ice/50 bg-sismeing-surface/50">
              <div className="flex gap-2">
                <button className="flex-1 btn-secondary text-sm py-2">Nuevo reporte</button>
                <button className="flex-1 btn-primary text-sm py-2">Sincronizar</button>
              </div>
            </div>
          </div>
        </div>
        
        <div className="absolute -bottom-6 -right-6 w-20 h-20 rounded-2xl bg-gradient-to-br from-sismeing-accent to-sismeing-primary shadow-xl flex items-center justify-center">
          <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function AdminDashboardMockup() {
  return (
    <div className="w-full h-full">
      <div className="w-full h-full flex items-center justify-center p-8">
        <div className="w-full max-w-2xl">
          <div className="bg-white rounded-2xl border border-sismeing-ice/50 overflow-hidden shadow-xl">
            <div className="bg-sismeing-surface px-6 py-4 border-b border-sismeing-ice/50">
              <h3 className="font-heading font-semibold text-sismeing-navy">Dashboard Operativo</h3>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-4 gap-4 mb-6">
                {[
                  { label: 'Reportes hoy', value: '24', color: 'sismeing-primary' },
                  { label: 'Pendientes', value: '8', color: 'sismeing-accent' },
                  { label: 'Equipos', value: '1,247', color: 'sismeing-navy' },
                  { label: 'Eficiencia', value: '94.2%', color: 'sismeing-accent' },
                ].map((kpi, i) => (
                  <div key={i} className="bg-sismeing-surface/50 rounded-lg p-3 text-center">
                    <p className="text-xs text-sismeing-muted">{kpi.label}</p>
                    <p className="text-xl font-heading font-bold text-sismeing-navy">{kpi.value}</p>
                  </div>
                ))}
              </div>
              <div className="flex items-end justify-center gap-2 h-40">
                {[40, 65, 45, 80, 55, 90, 70, 85, 60, 75, 50, 95].map((h, i) => (
                  <div key={i} className="flex-1 bg-sismeing-primary/20 rounded-t transition-all hover:bg-sismeing-primary/40" style={{ height: `${h}%` }} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function EquipmentDetailMockup() {
  return (
    <div className="w-full h-full flex items-center justify-center p-8">
      <div className="w-full max-w-2xl bg-white rounded-2xl border border-sismeing-ice/50 overflow-hidden shadow-xl">
        <div className="bg-gradient-to-r from-sismeing-primary to-sismeing-accent px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sismeing-ice text-sm">EQUIPO VRF-04</p>
              <h3 className="font-heading text-xl font-bold text-white">Unidad Exterior Daikin VRV IV</h3>
            </div>
            <span className="px-3 py-1 bg-white/20 text-white text-sm rounded-full font-medium">Activo</span>
          </div>
        </div>
        
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <MockupInfoItem label="Código" value="VRF-04-EXT-001" />
            <MockupInfoItem label="Cliente" value="Hospital Central Quito" />
            <MockupInfoItem label="Marca/Modelo" value="Daikin VRV IV" />
            <MockupInfoItem label="Capacidad" value="48 HP / 135 kW" />
            <MockupInfoItem label="Refrigerante" value="R-410A" />
            <MockupInfoItem label="Instalación" value="15/03/2022" />
            <MockupInfoItem label="Sistema VRF" value="SIS-VRF-01 (4 interiores)" />
            <MockupInfoItem label="Último mantenimiento" value="12/01/2024" />
          </div>

          <div className="border-t border-sismeing-ice/50 pt-6">
            <h4 className="font-heading font-semibold text-sismeing-navy mb-4">Historial de intervenciones</h4>
            <div className="space-y-3 max-h-60 overflow-y-auto">
              {[
                { date: '12/01/2024', type: 'Mantenimiento preventivo', tech: 'Carlos R.', status: 'Completado' },
                { date: '15/07/2023', type: 'Revisión de presiones', tech: 'Ana M.', status: 'Completado' },
                { date: '20/01/2023', type: 'Instalación inicial', tech: 'Equipo UNYX', status: 'Completado' },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-sismeing-surface/50 rounded-lg">
                  <div>
                    <p className="font-medium text-sismeing-navy text-sm">{item.type}</p>
                    <p className="text-xs text-sismeing-muted">{item.date} · {item.tech}</p>
                  </div>
                  <span className="px-2 py-1 text-xs bg-green-100 text-green-700 rounded-full">{item.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MockupCard({ title, count, icon }: { title: string; count: string; icon: string }) {
  const icons: Record<string, React.ReactNode> = {
    clipboard: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>,
    wrench: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
    plus: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>,
  };

  return (
    <div className="bg-sismeing-surface/50 rounded-xl p-4 border border-sismeing-ice/50">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-white border border-sismeing-ice/50 flex items-center justify-center text-sismeing-primary">
            {icons[icon]}
          </div>
          <div>
            <p className="text-xs text-sismeing-muted">{title}</p>
            <p className="font-heading text-2xl font-bold text-sismeing-navy">{count}</p>
          </div>
        </div>
        <svg className="w-5 h-5 text-sismeing-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </div>
    </div>
  );
}

function MockupDetail({ label, value, badge }: { label: string; value: string; badge?: string }) {
  return (
    <div className="flex items-center justify-between py-1">
      <span className="text-sismeing-muted">{label}</span>
      <div className="flex items-center gap-2">
        <span className="font-medium text-sismeing-navy">{value}</span>
        {badge === 'active' && <span className="px-2 py-0.5 text-xs bg-sismeing-accent/10 text-sismeing-accent rounded-full">● En vivo</span>}
        {badge === 'synced' && <span className="px-2 py-0.5 text-xs bg-green-100 text-green-700 rounded-full">✓ Sincronizado</span>}
      </div>
    </div>
  );
}

function MockupInfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-sismeing-surface/50 rounded-xl p-4 border border-sismeing-ice/50">
      <p className="text-xs text-sismeing-muted uppercase tracking-wide">{label}</p>
      <p className="font-heading font-medium text-sismeing-navy mt-1">{value}</p>
    </div>
  );
}

function ModalView({ view, onClose, onPrev, onNext }: { 
  view: { icon: React.ComponentType<{ className?: string }>; label: string; component: React.ReactNode };
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-white rounded-2xl overflow-hidden shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between p-4 border-b border-sismeing-ice/50 sticky top-0 bg-white z-10">
          <h3 id="modal-title" className="font-heading font-semibold text-sismeing-navy">{view.label}</h3>
          <div className="flex items-center gap-2">
            <button onClick={onPrev} className="p-2 text-sismeing-muted hover:text-sismeing-primary transition-colors" aria-label="Anterior">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            </button>
            <button onClick={onNext} className="p-2 text-sismeing-muted hover:text-sismeing-primary transition-colors" aria-label="Siguiente">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </button>
            <button onClick={onClose} className="p-2 text-sismeing-muted hover:text-sismeing-primary transition-colors" aria-label="Cerrar">
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-80px)]">
          {view.component}
        </div>
      </div>
    </div>
  );
}


