'use client';

import { ChevronUp } from 'lucide-react';
import { useState, useEffect } from 'react';
import { siteData } from '@/lib/data';

export function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-sismeing-navy text-white relative overflow-hidden no-print" role="contentinfo">
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute top-0 left-1/4 w-1/2 h-full bg-gradient-to-b from-sismeing-primary/20 to-transparent" />
      </div>

      <div className="section-container relative py-16 lg:py-24">
        <div className="grid lg:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-sismeing-primary to-sismeing-accent flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 00-9.78 2.096A4.001 4.001 0 003 15z" />
                </svg>
              </div>
              <span className="font-heading font-bold text-xl">UNYX SOLUTIONS</span>
            </div>
            <p className="text-sismeing-ice/80 leading-relaxed mb-6">
              Especialistas en transformación digital para empresas de climatización y mantenimiento técnico. 
              Creamos soluciones tecnológicas que potencian la operación en campo y la gestión administrativa.
            </p>
            <div className="flex items-center gap-4 text-sm text-sismeing-ice/60">
              <span>Guayaquil, Ecuador</span>
              <span>·</span>
              <span>info@unyxsolutions.com</span>
            </div>
          </div>

          <nav aria-label="Enlaces de la propuesta">
            <h3 className="font-heading font-semibold mb-4">Propuesta SISMEING 2.0</h3>
            <ul className="space-y-3 text-sm">
              {[
                { href: '#hero', label: 'Resumen ejecutivo' },
                { href: '#solucion', label: 'Arquitectura técnica' },
                { href: '#funcionalidades', label: 'Módulos funcionales' },
                { href: '#experiencia', label: 'Vistas conceptuales' },
                { href: '#implementacion', label: 'Cronograma' },
                { href: '#inversion', label: 'Alternativas comerciales' },
              ].map((item, index) => (
                <li key={index}>
                  <a href={item.href} className="text-sismeing-ice/80 hover:text-white transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-heading font-semibold mb-4">Contacto comercial</h3>
            <div className="space-y-3 text-sm text-sismeing-ice/80">
              <p>¿Listo para modernizar su operación?</p>
              <a href="#contacto" className="inline-flex items-center gap-2 text-white hover:text-sismeing-accent transition-colors font-medium">
                Solicitar reunión de revisión
                <ChevronUp className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
            
            <div className="mt-8 pt-8 border-t border-sismeing-primary/30">
              <p className="text-xs text-sismeing-ice/50">
                Esta landing page es una propuesta comercial de UNYX SOLUTIONS S.A.S. para SISMEING. 
                Los valores, alcance y condiciones están sujetos a validación contractual.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-sismeing-primary/30 flex flex-col lg:flex-row items-center justify-between gap-4">
          <p className="text-sm text-sismeing-ice/60">
            © {new Date().getFullYear()} UNYX SOLUTIONS S.A.S. Todos los derechos reservados.
          </p>
          
          <div className="flex items-center gap-6 text-sm text-sismeing-ice/60">
            <span>Propuesta comercial para SISMEING</span>
            <span>·</span>
            <span>Versión 2.0</span>
            <span>·</span>
            <a href="#inversion" className="hover:text-white transition-colors">Ver inversión</a>
            <a href="#contacto" className="hover:text-white transition-colors">Contactar</a>
          </div>
        </div>
      </div>

      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 w-12 h-12 rounded-full bg-sismeing-primary text-white flex items-center justify-center shadow-lg hover:shadow-xl hover:bg-sismeing-navy transition-all z-40"
          aria-label="Volver al inicio"
        >
          <ChevronUp className="w-6 h-6" aria-hidden="true" />
        </button>
      )}
    </footer>
  );
}