import React from 'react';

interface SectionEyebrowProps {
  label: string;
  tag?: string;
  className?: string;
}

export const SectionEyebrow: React.FC<SectionEyebrowProps> = ({
  label,
  tag,
  className = '',
}) => {
  return (
    <div className={`inline-flex items-center gap-2.5 text-xs font-medium text-white/80 ${className}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-white" />
      <span className="tracking-wide uppercase text-[11px] font-semibold text-white/70">{label}</span>
      {tag && (
        <span className="px-2 py-0.5 rounded-full border border-white/10 text-white/50 text-[10px] tracking-normal font-normal">
          {tag}
        </span>
      )}
    </div>
  );
};
