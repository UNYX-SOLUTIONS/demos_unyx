'use client';

import { useState, useEffect } from 'react';
import { CheckCircle, Smartphone, ClipboardCheck, Camera, Send, Wifi, WifiOff } from 'lucide-react';

export function AppDemoAnimation() {
  const [step, setStep] = useState(0);
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 5);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsOnline((prev) => !prev);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const steps = [
    { label: 'Nuevo mantenimiento', icon: ClipboardCheck, color: 'sismeing-primary' },
    { label: 'Llenado de datos', icon: Smartphone, color: 'sismeing-accent' },
    { label: 'Captura de evidencias', icon: Camera, color: 'sismeing-primary' },
    { label: 'Envío de reporte', icon: Send, color: 'sismeing-accent' },
    { label: 'Registro exitoso', icon: CheckCircle, color: 'green-500' },
  ];

  return (
    <div className="relative w-full h-full flex items-center justify-center p-8">
      <div className="relative">
        <div className="relative w-64 h-[480px] bg-sismeing-navy rounded-[40px] p-2 shadow-2xl">
          <div className="bg-white rounded-[36px] overflow-hidden h-full flex flex-col">
            <div className="bg-sismeing-primary px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                  <Smartphone className="w-4 h-4 text-white" />
                </div>
                <span className="text-white text-sm font-medium">SISMEING Técnico</span>
              </div>
              <div className="flex items-center gap-1">
                {isOnline ? (
                  <Wifi className="w-4 h-4 text-green-300" />
                ) : (
                  <WifiOff className="w-4 h-4 text-amber-300" />
                )}
              </div>
            </div>

            <div className="flex-1 p-4 flex flex-col items-center justify-center space-y-6">
              {steps.map((s, index) => {
                const Icon = s.icon;
                const isActive = index === step;
                const isCompleted = index < step;
                
                return (
                  <div
                    key={index}
                    className={`flex items-center gap-3 w-full transition-all duration-500 ${
                      isActive ? 'scale-105' : isCompleted ? 'opacity-60' : 'opacity-30'
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-500 ${
                        isActive
                          ? `bg-${s.color} text-white shadow-lg`
                          : isCompleted
                          ? 'bg-green-100 text-green-600'
                          : 'bg-sismeing-surface text-sismeing-muted'
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle className="w-5 h-5" />
                      ) : (
                        <Icon className="w-5 h-5" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className={`text-sm font-medium transition-colors ${
                        isActive ? 'text-sismeing-navy' : 'text-sismeing-muted'
                      }`}>
                        {s.label}
                      </p>
                      {isActive && (
                        <div className="mt-1 h-1 bg-sismeing-ice rounded-full overflow-hidden">
                          <div className="h-full bg-sismeing-primary rounded-full animate-pulse" style={{ width: '60%' }} />
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              {step === 4 && (
                <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-xl text-center animate-fade-in">
                  <CheckCircle className="w-8 h-8 text-green-500 mx-auto mb-2" />
                  <p className="text-sm font-medium text-green-700">¡Registro exitoso!</p>
                  <p className="text-xs text-green-600 mt-1">Reporte #VT-2024-0142 sincronizado</p>
                </div>
              )}
            </div>

            <div className="px-4 py-3 border-t border-sismeing-ice/50 bg-sismeing-surface/50">
              <div className="flex gap-2">
                <button className="flex-1 btn-secondary text-xs py-2">Borrador</button>
                <button className="flex-1 btn-primary text-xs py-2">Enviar</button>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute -bottom-4 -right-4 w-16 h-16 rounded-2xl bg-gradient-to-br from-sismeing-accent to-sismeing-primary shadow-xl flex items-center justify-center animate-float">
          <CheckCircle className="w-8 h-8 text-white" />
        </div>
      </div>
    </div>
  );
}