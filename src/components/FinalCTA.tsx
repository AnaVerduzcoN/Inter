import React from 'react';
import { motion } from 'motion/react';
import { AppleButton } from './AppleButton';
import { LogoMark } from './Icons';

interface FinalCTAProps {
  onRequestQuote?: () => void;
  onNavigate?: (id: string) => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({
  onRequestQuote,
  onNavigate,
}) => {
  return (
    <div className="relative z-10">
      <section className="max-w-6xl mx-auto px-6 py-20 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="liquid-glass relative overflow-hidden rounded-3xl px-8 py-16 md:py-24 text-center border border-white/10"
        >
          {/* Radial glow overlay from design 1 */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(600px circle at 50% 0%, rgba(255,255,255,0.18), transparent 70%)',
              opacity: 0.35,
            }}
          />

          <div className="relative z-10 flex flex-col items-center">
            <h2 className="text-4xl md:text-6xl font-semibold tracking-tight leading-[1.02] text-white">
              Conecta tu infraestructura. <br />
              Abre tu futuro.
            </h2>

            <p className="mt-6 text-white/60 max-w-md mx-auto text-sm leading-[1.6]">
              Únete a los ISPs, operadores y empresas que impulsan su conectividad
              en Quintana Roo con INTERSHOCK NETWORKS.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <AppleButton
                onClick={onRequestQuote}
                label="Solicitar cotización"
                variant="contact"
                className="!px-8 !py-3.5"
              />
              <AppleButton
                variant="whatsapp"
                label="WhatsApp (+52 998 475 5579)"
                href="https://wa.me/529984755579?text=Hola,%20me%20comunico%20desde%20INTERSHOCK%20NETWORKS%20para%20solicitar%20informaci%C3%B3n"
                className="!px-7 !py-3.5"
              />
            </div>
          </div>
        </motion.div>
      </section>

      {/* Footer from design 1 without Apple logo */}
      <footer className="border-t border-white/10 max-w-6xl mx-auto px-6 py-12 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-white/50">
        <div className="flex items-center gap-3">
          <LogoMark className="w-6 h-6 text-white" />
          <span>© 2026 INTERSHOCK NETWORKS. Todos los derechos reservados.</span>
        </div>

        <div className="flex items-center gap-6">
          <a
            href="https://wa.me/529984755579"
            target="_blank"
            rel="noreferrer"
            className="hover:text-white transition-colors"
          >
            +52 998 475 5579
          </a>
          <a
            href="mailto:soporteinthershock@gmail.com"
            className="hover:text-white transition-colors"
          >
            soporteinthershock@gmail.com
          </a>
          <button
            onClick={() => onNavigate?.('red')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Nuestra Red
          </button>
          <button
            onClick={() => onNavigate?.('noc')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            NOC 24/7
          </button>
        </div>
      </footer>
    </div>
  );
};
