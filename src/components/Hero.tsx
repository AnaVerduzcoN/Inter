import React from 'react';
import { motion } from 'motion/react';
import { AppleButton } from './AppleButton';

interface HeroProps {
  onRequestQuote?: () => void;
  onNavigate?: (id: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onRequestQuote, onNavigate }) => {
  const gradientStyle: React.CSSProperties = {
    backgroundImage:
      'linear-gradient(to right, #091020 0%, #0B2551 12.5%, #A4F4FD 32.5%, #00d2ff 50%, #0B2551 67.5%, #091020 87.5%, #091020 100%)',
    backgroundSize: '200% auto',
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    color: 'transparent',
    WebkitTextFillColor: 'transparent',
    filter: 'url(#c3-noise)',
    display: 'inline-block',
  };

  return (
    <section id="inicio" className="relative z-10 pt-16 md:pt-28 pb-20 text-center flex flex-col items-center px-6">
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.3,
          duration: 0.8,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="text-4xl md:text-7xl font-semibold tracking-tight leading-[0.9] flex flex-col items-center"
      >
        <span className="text-white">Tu conexión.</span>
        <span className="animate-shiny mt-2 md:mt-3" style={gradientStyle}>
          Revitalizada
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.7 }}
        className="mt-8 text-white/60 max-w-md text-base leading-[1.5]"
      >
        INTERSHOCK NETWORKS conecta ISPs, empresas y operadores mediante
        infraestructura de telecomunicaciones de alta capacidad en Quintana Roo.
        Fibra óptica, IP Transit y transporte de datos con máxima estabilidad.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.7 }}
        className="mt-8 flex flex-col items-center gap-3.5"
      >
        <div className="flex flex-wrap items-center justify-center gap-3">
          <AppleButton
            onClick={onRequestQuote}
            label="Solicitar cotización"
            variant="contact"
            className="!px-7 !py-3.5"
          />
          <AppleButton
            variant="glass"
            onClick={() => onNavigate?.('noc')}
            label="Probar Looking Glass"
            className="!px-6 !py-3.5"
          />
        </div>
        <span className="text-xs text-white/40">
          Atención técnica inmediata WhatsApp: +52 998 475 5579 · Quintana Roo
        </span>
      </motion.div>
    </section>
  );
};
