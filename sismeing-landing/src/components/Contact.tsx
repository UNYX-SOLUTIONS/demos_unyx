'use client';

import { Mail, Phone, MapPin, Clock, MessageCircle, ArrowRight, CheckCircle } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { siteData } from '@/lib/data';

export function Contact() {
  const { ref, isVisible } = useScrollAnimation(0.1);
  const contactData = siteData.sections.find(s => s.id === 'contacto')! as any;

  return (
    <section
      id="contacto"
      ref={ref}
      className="py-20 lg:py-32 bg-white relative overflow-hidden"
      aria-labelledby="contacto-title"
    >
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-sismeing-ice/30 to-transparent" />
        <div className="absolute bottom-0 left-0 w-1/3 h-2/3 bg-gradient-to-tr from-sismeing-surface/50 to-transparent" />
      </div>

      <div className="section-container relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div className="animate-on-scroll" style={{ animationDelay: isVisible ? '0ms' : '100ms' }}>
            <h2 id="contacto-title" className="section-title text-center lg:text-left">
              {contactData.title}
            </h2>
            <p className="section-subtitle text-center lg:text-left mt-4">
              {contactData.description}
            </p>

            <div className="mt-10 space-y-6">
              <ContactInfoItem
                icon={Mail}
                label="Correo electrónico"
                value="info@unyxsolutions.com"
                href="mailto:info@unyxsolutions.com"
              />
              <ContactInfoItem
                icon={Phone}
                label="Teléfono / WhatsApp"
                value="0983361386"
                href="https://wa.me/593983361386"
              />
              <ContactInfoItem
                icon={MapPin}
                label="Ubicación"
                value="Guayaquil, Ecuador"
              />
              <ContactInfoItem
                icon={Clock}
                label="Horario de atención"
                value="Lun - Vie: 09:00 - 18:00 (GMT-5)"
              />
            </div>

            <div className="mt-10">
              <a
                href="https://wa.me/593983361386?text=Hola,%20me%20interesa%20conocer%20m%C3%A1s%20sobre%20la%20propuesta%20SISMEING%202.0"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full sm:w-auto inline-flex items-center gap-3"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                Escribir por WhatsApp
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="animate-on-scroll" style={{ animationDelay: '200ms' }}>
            <div className="card p-6 lg:p-8">
              <h3 className="font-heading text-xl text-sismeing-navy mb-6 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-sismeing-accent" aria-hidden="true" />
                Próximos pasos
              </h3>
              <ol className="space-y-4 text-sm text-sismeing-text">
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-sismeing-primary text-white text-xs font-heading font-bold flex items-center justify-center flex-shrink-0">1</span>
                  Revisamos la propuesta y validamos el alcance técnico
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-sismeing-primary text-white text-xs font-heading font-bold flex items-center justify-center flex-shrink-0">2</span>
                  Definimos la alternativa comercial (A o B)
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-sismeing-primary text-white text-xs font-heading font-bold flex items-center justify-center flex-shrink-0">3</span>
                  Firmamos el contrato y coordinamos accesos
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-sismeing-primary text-white text-xs font-heading font-bold flex items-center justify-center flex-shrink-0">4</span>
                  Iniciamos la fase de validación y diseño
                </li>
              </ol>

              <div className="mt-8 pt-6 border-t border-sismeing-ice/50">
                <p className="text-sm text-sismeing-muted">
                  Estamos listos para revisar la propuesta, validar el alcance y definir juntos la alternativa que mejor se adapte a su operación.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-sismeing-ice/50 text-center animate-on-scroll" style={{ animationDelay: '300ms' }}>
          <p className="text-sismeing-muted">
            {contactData.footer}
          </p>
        </div>
      </div>
    </section>
  );
}

function ContactInfoItem({ icon: Icon, label, value, href }: { 
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  href?: string;
}) {
  const content = href ? (
    <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noopener noreferrer' : undefined} className="text-sismeing-primary hover:underline font-medium">{value}</a>
  ) : (
    <span className="text-sismeing-text">{value}</span>
  );

  return (
    <div className="flex items-start gap-4 p-4 bg-sismeing-surface/50 rounded-xl border border-sismeing-ice/50 group">
      <div className="w-10 h-10 rounded-lg bg-white border border-sismeing-ice/50 flex items-center justify-center flex-shrink-0 group-hover:bg-sismeing-primary group-hover:border-sismeing-primary transition-colors">
        <Icon className="w-5 h-5 text-sismeing-primary group-hover:text-white transition-colors" aria-hidden="true" />
      </div>
      <div>
        <p className="text-xs text-sismeing-muted uppercase tracking-wide">{label}</p>
        <p className="text-sm mt-1">{content}</p>
      </div>
    </div>
  );
}