import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2 } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MenuBarStrip } from './components/MenuBarStrip';
import { NocMockup } from './components/NocMockup';
import { FeatureTriage } from './components/FeatureTriage';
import { LogoCloud } from './components/LogoCloud';
import { Testimonials } from './components/Testimonials';
import { PricingSection } from './components/PricingSection';
import { NetworkInfrastructure } from './components/NetworkInfrastructure';
import { SuccessStoriesAndCompany } from './components/SuccessStoriesAndCompany';
import { FinalCTA } from './components/FinalCTA';
import { LogoMark } from './components/Icons';
import { AppleButton } from './components/AppleButton';

export default function App() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [modalService, setModalService] = useState('Internet Dedicado');
  const [modalLocation, setModalLocation] = useState('');
  const [modalName, setModalName] = useState('');
  const [modalPhone, setModalPhone] = useState('');
  const [modalCompany, setModalCompany] = useState('');
  const [modalSuccess, setModalSuccess] = useState(false);

  const handleNavigate = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenQuote = (service?: string) => {
    if (service) setModalService(service);
    setQuoteModalOpen(true);
  };

  const handleFactibilidad = (lugar: string) => {
    setModalLocation(lugar);
    setQuoteModalOpen(true);
  };

  const handleModalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setModalSuccess(true);
    setTimeout(() => {
      const msg = `Hola INTERSHOCK NETWORKS, solicito factibilidad/cotización:
- Servicio: ${modalService}
- Ubicación: ${modalLocation || 'Quintana Roo'}
- Contacto: ${modalName}
- Empresa: ${modalCompany || 'Particular'}
- Teléfono: ${modalPhone}`;
      window.open(
        `https://wa.me/529984755579?text=${encodeURIComponent(msg)}`,
        '_blank'
      );
      setQuoteModalOpen(false);
      setModalSuccess(false);
    }, 1000);
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#0c0c0c] text-white">
      {/* Root SVG noise filter for shiny headline */}
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
        <filter id="c3-noise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves="2"
            stitchTiles="stitch"
          />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.35 0"
          />
          <feComposite in2="SourceGraphic" operator="in" result="noise" />
          <feBlend in="SourceGraphic" in2="noise" mode="multiply" />
        </filter>
      </svg>

      {/* Global background video (fixed, behind everything) */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover pointer-events-none"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260508_064122_c4750c0e-7476-4b44-94a2-a85a65c63bf2.mp4"
        />
      </div>

      {/* Two hidden-on-mobile fixed vertical guide lines at the 36rem container edges */}
      <div className="hidden md:block pointer-events-none fixed inset-y-0 left-1/2 -translate-x-[calc(50%+36rem)] w-px bg-white/10 z-[5]" />
      <div className="hidden md:block pointer-events-none fixed inset-y-0 left-1/2 translate-x-[calc(-50%+36rem)] w-px bg-white/10 z-[5]" />

      {/* Section 1 — Navbar */}
      <Navbar
        onRequestQuote={() => handleOpenQuote()}
        onNavigate={handleNavigate}
      />

      {/* Section 2 — Hero */}
      <Hero
        onRequestQuote={() => handleOpenQuote()}
        onNavigate={handleNavigate}
      />

      {/* Section 3 — macOS menu bar strip */}
      <MenuBarStrip onNavigate={handleNavigate} />

      {/* Section 4 — Realistic NOC & Looking Glass Mockup */}
      <NocMockup />

      {/* Section 5 — FeatureTriage (Servicios de Red) */}
      <FeatureTriage />

      {/* Section 6 — LogoCloud */}
      <LogoCloud />

      {/* Section 7 — Testimonials */}
      <Testimonials />

      {/* Section 8 — Pricing (Paquetes y Promociones) */}
      <PricingSection onSelectPlan={(plan) => handleOpenQuote(plan)} />

      {/* Section 9 — Nuestra Red & Cobertura Interactiva */}
      <NetworkInfrastructure onFactibilidad={handleFactibilidad} />

      {/* Section 10 — Casos de Éxito, Empresa & Academy */}
      <SuccessStoriesAndCompany onRequestQuote={() => handleOpenQuote('Capacitación Academy')} />

      {/* Section 11 — FinalCTA + Footer */}
      <FinalCTA
        onRequestQuote={() => handleOpenQuote()}
        onNavigate={handleNavigate}
      />

      {/* Factibilidad & Quote Modal in exact liquid-glass style */}
      <AnimatePresence>
        {quoteModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="liquid-glass border border-white/20 rounded-3xl w-full max-w-md p-6 sm:p-8 bg-[#0f1115]/95 shadow-2xl relative"
            >
              <button
                onClick={() => setQuoteModalOpen(false)}
                className="absolute top-5 right-5 text-white/50 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-4">
                <LogoMark className="w-7 h-7 text-white" />
                <div>
                  <h3 className="text-base font-semibold text-white">
                    Solicitud de Factibilidad y Cotización
                  </h3>
                  <p className="text-xs text-white/50">
                    INTERSHOCK NETWORKS · Quintana Roo
                  </p>
                </div>
              </div>

              {modalSuccess ? (
                <div className="py-8 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-white/10 text-white flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div className="text-sm font-semibold text-white">
                    Conectando con WhatsApp...
                  </div>
                  <div className="text-xs text-white/50">
                    Abriendo chat directo con el equipo técnico y comercial (+52 998 475 5579).
                  </div>
                </div>
              ) : (
                <form onSubmit={handleModalSubmit} className="space-y-3 text-xs">
                  <div>
                    <label className="block text-white/70 mb-1">
                      Servicio o Paquete de Interés
                    </label>
                    <input
                      type="text"
                      value={modalService}
                      onChange={(e) => setModalService(e.target.value)}
                      className="w-full bg-black/50 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-white/30"
                    />
                  </div>

                  <div>
                    <label className="block text-white/70 mb-1">
                      Localidad o Municipio
                    </label>
                    <input
                      type="text"
                      value={modalLocation}
                      onChange={(e) => setModalLocation(e.target.value)}
                      placeholder="Ej. Cancún, Playa del Carmen, Tulum, Bacalar..."
                      className="w-full bg-black/50 border border-white/10 rounded-xl px-3 py-2 text-white placeholder:text-white/30 focus:outline-none focus:border-white/30"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-white/70 mb-1">
                        Tu Nombre
                      </label>
                      <input
                        type="text"
                        required
                        value={modalName}
                        onChange={(e) => setModalName(e.target.value)}
                        placeholder="Nombre completo"
                        className="w-full bg-black/50 border border-white/10 rounded-xl px-3 py-2 text-white placeholder:text-white/30 focus:outline-none focus:border-white/30"
                      />
                    </div>
                    <div>
                      <label className="block text-white/70 mb-1">
                        Empresa / ISP
                      </label>
                      <input
                        type="text"
                        value={modalCompany}
                        onChange={(e) => setModalCompany(e.target.value)}
                        placeholder="Nombre comercial"
                        className="w-full bg-black/50 border border-white/10 rounded-xl px-3 py-2 text-white placeholder:text-white/30 focus:outline-none focus:border-white/30"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-white/70 mb-1">
                      Teléfono o WhatsApp
                    </label>
                    <input
                      type="tel"
                      required
                      value={modalPhone}
                      onChange={(e) => setModalPhone(e.target.value)}
                      placeholder="+52 998 ..."
                      className="w-full bg-black/50 border border-white/10 rounded-xl px-3 py-2 text-white placeholder:text-white/30 focus:outline-none focus:border-white/30"
                    />
                  </div>

                  <div className="pt-2 flex items-center justify-between">
                    <span className="text-[11px] text-white/40">
                      Respuesta técnica directa · Quintana Roo
                    </span>
                    <AppleButton
                      label="Enviar Solicitud"
                      variant="contact"
                      className="!py-2.5 !px-6 !text-xs"
                    />
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Floating High-End Contact Button */}
      <aside aria-label="Contacto directo" className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => handleOpenQuote()}
          className="group relative flex items-center gap-2.5 px-5 py-3 rounded-full bg-white text-black font-semibold text-xs shadow-[0_10px_35px_rgba(255,255,255,0.22)] hover:shadow-[0_12px_45px_rgba(164,244,253,0.45)] hover:scale-105 active:scale-95 transition-all cursor-pointer border border-white/60"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-black opacity-40"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-black"></span>
          </span>
          <span>Contactar Ingeniero NOC</span>
        </button>
      </aside>
    </div>
  );
}
