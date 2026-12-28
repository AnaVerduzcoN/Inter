import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { LogoMark } from './Icons';
import { AppleButton } from './AppleButton';

interface NavbarProps {
  onRequestQuote: () => void;
  onNavigate: (id: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onRequestQuote, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Paquetes', id: 'paquetes' },
    { name: 'Servicios', id: 'servicios' },
    { name: 'Nuestra Red', id: 'red' },
    { name: 'NOC', id: 'noc' },
    { name: 'Looking Glass', id: 'looking-glass' },
    { name: 'Empresa', id: 'empresa' },
    { name: 'Contacto', id: 'contacto' },
  ];

  const handleLinkClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="relative z-40 w-full pt-6 md:pt-8"
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Left: LogoMark + Intershock Networks typography */}
        <div className="flex items-center gap-3">
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('inicio');
            }}
            className="flex items-center gap-2.5 text-white hover:opacity-80 transition-opacity"
            aria-label="INTERSHOCK NETWORKS"
          >
            <LogoMark className="w-8 h-8 text-white" />
            <span className="font-semibold text-sm tracking-wider uppercase text-white">
              INTERSHOCK
            </span>
          </a>
        </div>

        {/* Center: Desktop links with staggered animation */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Navegación principal">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.id);
              }}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.05, duration: 0.4 }}
              className="text-white/70 text-sm font-medium hover:text-white transition-colors cursor-pointer"
            >
              {link.name}
            </motion.a>
          ))}
        </nav>

        {/* Right Desktop: AppleButton */}
        <div className="hidden md:block">
          <AppleButton
            label="Solicitar cotización"
            onClick={onRequestQuote}
          />
        </div>

        {/* Mobile Right: Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="w-10 h-10 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Abrir menú"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden max-w-6xl mx-auto px-6 pt-4"
          >
            <div className="liquid-glass rounded-2xl p-5 border border-white/10 flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.id);
                  }}
                  className="text-white/80 hover:text-white text-base font-medium py-1"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-2 border-t border-white/10">
                <AppleButton
                  full
                  label="Solicitar cotización"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onRequestQuote();
                  }}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
