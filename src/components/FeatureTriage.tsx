import React from 'react';
import { motion } from 'motion/react';
import { SectionEyebrow } from './SectionEyebrow';

export const FeatureTriage: React.FC = () => {
  const chips = [
    'IP Transit',
    'Transporte 100G',
    'Internet Dedicado',
    'Fibra Óptica',
    'MPLS Privado',
    'NextTV HD',
  ];

  const triageGroups = [
    {
      name: 'IP Transit Carrier',
      count: 4,
      dotColor: '#ffffff',
      items: ['IPv4 / IPv6 Dual Stack', 'BGP Peering directo con Tier-1'],
    },
    {
      name: 'Transporte de Datos',
      count: 7,
      dotColor: '#e5e5e5',
      items: ['Anillo Riviera Maya 40G', 'Enlace La Ideal ↔ Tulum 10G'],
    },
    {
      name: 'Internet Dedicado',
      count: 18,
      dotColor: '#a3a3a3',
      items: ['IP Pública fija y SLA 99.99%', 'Monitoreo activo NOC 24/7'],
    },
    {
      name: 'NAPs y Distribución',
      count: 13,
      dotColor: '#525252',
      items: ['Bacalar · Felipe Carrillo Puerto · Cozumel'],
    },
  ];

  return (
    <section id="servicios" className="relative z-10 max-w-6xl mx-auto px-6 py-20 md:py-28">
      <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-start">
        {/* Left column motion */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-start"
        >
          <SectionEyebrow label="Servicios" tag="Grado Carrier" />
          <h2 className="mt-5 text-3xl md:text-5xl font-semibold tracking-tight leading-[1.02]">
            Conecta tu red <br />
            en una sola infraestructura.
          </h2>
          <p className="mt-6 text-white/60 text-base leading-[1.6] max-w-md">
            INTERSHOCK gestiona cada requerimiento de transporte, tránsito IP y distribución.
            Rutas optimizadas con BGP, baja latencia y alta capacidad para que tu negocio
            o ISP escale sin fricciones en todo Quintana Roo.
          </p>

          {/* Chips Row */}
          <div className="mt-8 flex flex-wrap gap-2.5">
            {chips.map((chip) => (
              <span
                key={chip}
                className="text-xs text-white/70 px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.03] hover:border-white/20 transition-colors"
              >
                {chip}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Right column: Liquid-glass card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="liquid-glass rounded-2xl p-5 border border-white/10"
        >
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <span className="text-xs font-medium text-white/80">
              Infraestructura · 18 nodos en operación
            </span>
            <span className="text-[11px] font-mono text-[#00d2ff]">
              100% disponible
            </span>
          </div>

          <div className="mt-4 space-y-3">
            {triageGroups.map((group) => (
              <div
                key={group.name}
                className="liquid-glass rounded-lg p-3 border border-white/10 hover:border-white/20 transition-all hover:translate-x-0.5"
              >
                <div className="flex items-center justify-between text-xs mb-2">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: group.dotColor }}
                    />
                    <span className="font-semibold text-white">
                      {group.name}
                    </span>
                  </div>
                  <span className="text-[11px] text-white/50 font-mono">
                    ({group.count})
                  </span>
                </div>

                <div className="space-y-1">
                  {group.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="text-xs text-white/70 flex items-center gap-2"
                    >
                      <span className="w-1 h-1 rounded-full bg-white/30" />
                      <span className="truncate">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
