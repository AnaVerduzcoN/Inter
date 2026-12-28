import React from 'react';
import { ChevronRight, ArrowUpRight } from 'lucide-react';
import { SignalPulseIcon, WhatsAppIcon } from './Icons';

interface AppleButtonProps {
  label?: string;
  full?: boolean;
  onClick?: () => void;
  className?: string;
  variant?: 'white' | 'glass' | 'contact' | 'whatsapp';
  href?: string;
  icon?: React.ReactNode;
}

export const AppleButton: React.FC<AppleButtonProps> = ({
  label = 'Solicitar Cotización',
  full = false,
  onClick,
  className = '',
  variant = 'white',
  href,
  icon,
}) => {
  const baseClasses = `group relative inline-flex items-center justify-center gap-2.5 rounded-full font-medium text-sm px-6 py-3 transition-all duration-300 cursor-pointer active:scale-[0.98] select-none ${
    full ? 'w-full' : ''
  }`;

  const variantClasses = {
    white:
      'bg-white text-black hover:bg-white/90 shadow-[0_4px_24px_rgba(255,255,255,0.18)] hover:shadow-[0_6px_28px_rgba(255,255,255,0.28)]',
    glass:
      'liquid-glass border border-white/15 text-white hover:border-white/30 hover:bg-white/5 backdrop-blur-md',
    contact:
      'bg-gradient-to-r from-white via-white/95 to-white/90 text-black font-semibold shadow-[0_0_30px_rgba(255,255,255,0.25)] hover:shadow-[0_0_40px_rgba(164,244,253,0.4)] border border-white/40',
    whatsapp:
      'liquid-glass border border-[#25D366]/40 text-white hover:border-[#25D366]/80 hover:bg-[#25D366]/10 shadow-[0_0_25px_rgba(37,211,102,0.15)] hover:shadow-[0_0_35px_rgba(37,211,102,0.3)]',
  };

  const defaultIcon =
    variant === 'whatsapp' ? (
      <WhatsAppIcon className="w-4 h-4 text-[#25D366] flex-shrink-0" />
    ) : (
      <SignalPulseIcon className="w-3.5 h-3.5 opacity-70 flex-shrink-0" />
    );

  const content = (
    <>
      {icon ? icon : defaultIcon}
      <span className="tracking-tight">{label}</span>
      {variant === 'whatsapp' ? (
        <ArrowUpRight className="w-4 h-4 text-[#25D366] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      ) : (
        <ChevronRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-[2px]" />
      )}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
        className={`${baseClasses} ${variantClasses[variant]} ${className}`}
        onClick={onClick}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
    >
      {content}
    </button>
  );
};

export const ContactButton = AppleButton;
