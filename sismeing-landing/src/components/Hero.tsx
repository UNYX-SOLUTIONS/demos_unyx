'use client';

import { useState } from 'react';
import { ArrowRight, ChevronDown, Target, Shield, Zap, Layers } from 'lucide-react';
import { AppDemoAnimation } from '@/components/AppDemoAnimation';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { siteData } from '@/lib/data';

export function Hero() {
  const { ref, isVisible } = useScrollAnimation(0.1);
  const heroData = siteData.sections.find(s => s.id === 'hero')! as any;

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 lg:pt-20"
      aria-labelledby="hero-title"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-sismeing-ice/20 via-transparent to-sismeing-surface/30" aria-hidden="true" />

      <div className="relative section-container py-12 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="text-center lg:text-left animate-on-scroll" style={{ animationDelay: isVisible ? '0ms' : '200ms' }}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sismeing-ice/50 text-sismeing-primary text-sm font-medium mb-6">
              <Target className="w-4 h-4" aria-hidden="true" />
              {heroData.eyebrow}
            </span>
            
            <h1 id="hero-title" className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-sismeing-navy leading-tight mb-6">
              {heroData.title}
            </h1>
            
            <p className="text-xl sm:text-2xl text-sismeing-muted mb-8 max-w-xl mx-auto lg:mx-0">
              {heroData.subtitle}
            </p>
            
            <p className="text-lg text-sismeing-text mb-10 max-w-lg mx-auto lg:mx-0 leading-relaxed">
              {heroData.description}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-16">
              <button
                onClick={() => scrollToSection(heroData.primary_target)}
                className="btn-primary group w-full sm:w-auto"
              >
                {heroData.primary_cta}
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </button>
              <button
                onClick={() => scrollToSection(heroData.secondary_target)}
                className="btn-secondary w-full sm:w-auto"
              >
                {heroData.secondary_cta}
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-8 text-sm text-sismeing-muted">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-sismeing-accent" aria-hidden="true" />
                <span>Seguridad enterprise</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-sismeing-accent" aria-hidden="true" />
                <span>Rendimiento nativo</span>
              </div>
              <div className="flex items-center gap-2">
                <Layers className="w-5 h-5 text-sismeing-accent" aria-hidden="true" />
                <span>Arquitectura modular</span>
              </div>
            </div>
          </div>

          <div className="relative animate-on-scroll" style={{ animationDelay: '300ms' }}>
            <AppDemoAnimation />
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce" aria-hidden="true">
        <ChevronDown className="w-8 h-8 text-sismeing-accent/60" />
      </div>
    </section>
  );
}