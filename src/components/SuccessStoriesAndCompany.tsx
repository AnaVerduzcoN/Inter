import React from 'react';
import { motion } from 'motion/react';
import { SectionEyebrow } from './SectionEyebrow';
import { AppleButton } from './AppleButton';

export const SuccessStoriesAndCompany: React.FC<{ onRequestQuote?: () => void }> = ({
  onRequestQuote,
}) => {
  const academyTopics = [
    'Fibra óptica',
    'OTDR',
    'GPON / XGS-PON',
    'MikroTik',
    'BGP',
    'OSPF',
    'MPLS',
    'IPv6',
    'NOC',
    'Redes ISP',
  ];

  return (
    <div id="empresa" className="relative z-10 max-w-6xl mx-auto px-6 py-20 md:py-28 space-y-20 border-t border-white/10">
      {/* Casos de Éxito */}
      <section>
        <SectionEyebrow label="Casos de Éxito" tag="En Operación" />
        <h2 className="mt-5 text-3xl md:text-5xl font-semibold tracking-tight leading-[1.02] text-white">
          Infraestructura en operación.
        </h2>
        <p className="mt-4 text-white/60 text-sm max-w-md">
          Implementaciones de alta disponibilidad en Quintana Roo sobre enlaces de fibra óptica.
        </p>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Caso 1 */}
          <div className="liquid-glass rounded-2xl p-6 border border-white/10 flex flex-col justify-between">
            <div>
              <div className="text-xs text-white/40 uppercase font-mono tracking-wider mb-2">
                La Ideal · Tulum
              </div>
              <h3 className="text-xl font-semibold text-white tracking-tight">
                Transporte de 10 Gbps
              </h3>
              <p className="mt-3 text-xs text-white/60 leading-relaxed">
                Implementación de transporte de alta capacidad mediante infraestructura de fibra
                óptica para conectividad entre diferentes puntos de la red.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 grid grid-cols-3 gap-2 text-xs">
              <div>
                <span className="text-white/40 text-[10px] uppercase block">Capacidad</span>
                <span className="font-semibold text-white">10 Gbps</span>
              </div>
              <div>
                <span className="text-white/40 text-[10px] uppercase block">Tecnología</span>
                <span className="font-semibold text-white">Fibra óptica</span>
              </div>
              <div>
                <span className="text-white/40 text-[10px] uppercase block">Servicio</span>
                <span className="font-semibold text-white">Transporte</span>
              </div>
            </div>
          </div>

          {/* Caso 2 */}
          <div className="liquid-glass rounded-2xl p-6 border border-white/10 flex flex-col justify-between">
            <div>
              <div className="text-xs text-white/40 uppercase font-mono tracking-wider mb-2">
                Proveedor regional de Internet
              </div>
              <h3 className="text-xl font-semibold text-white tracking-tight">
                Expansión de ISP
              </h3>
              <p className="mt-3 text-xs text-white/60 leading-relaxed">
                Implementación de infraestructura para permitir el crecimiento de un proveedor
                regional de Internet en Quintana Roo.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 grid grid-cols-4 gap-1 text-xs">
              <div>
                <span className="text-white/40 text-[10px] uppercase block">Solución</span>
                <span className="font-semibold text-white">Transporte</span>
              </div>
              <div>
                <span className="text-white/40 text-[10px] uppercase block">Medio</span>
                <span className="font-semibold text-white">Fibra óptica</span>
              </div>
              <div>
                <span className="text-white/40 text-[10px] uppercase block">Enlace</span>
                <span className="font-semibold text-white">Interconexión</span>
              </div>
              <div>
                <span className="text-white/40 text-[10px] uppercase block">Red</span>
                <span className="font-semibold text-white">Internet</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Empresa & Trayectoria */}
      <section className="liquid-glass rounded-2xl p-8 border border-white/10">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pb-8 border-b border-white/10">
          <div>
            <SectionEyebrow label="Empresa" tag="10 Años" />
            <h2 className="mt-3 text-2xl md:text-4xl font-semibold tracking-tight text-white">
              Construimos infraestructura para conectar el futuro.
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-white/60 max-w-xl leading-relaxed">
              INTERSHOCK NETWORKS es una empresa de telecomunicaciones enfocada en desarrollar
              infraestructura de conectividad para ISPs, empresas y operadores.
            </p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-1.5">
            <div className="text-xs font-semibold text-white uppercase tracking-wider">
              Misión
            </div>
            <p className="text-xs text-white/60 leading-relaxed">
              Conectar personas, comunidades y empresas mediante infraestructura de telecomunicaciones
              confiable, accesible y escalable.
            </p>
          </div>

          <div className="space-y-1.5">
            <div className="text-xs font-semibold text-white uppercase tracking-wider">
              Visión
            </div>
            <p className="text-xs text-white/60 leading-relaxed">
              Convertirnos en uno de los principales proveedores de infraestructura y servicios de
              telecomunicaciones de Quintana Roo.
            </p>
          </div>

          <div className="space-y-1.5">
            <div className="text-xs font-semibold text-white uppercase tracking-wider">
              Historia
            </div>
            <p className="text-xs text-white/60 leading-relaxed">
              10 años de trayectoria. En 2022 iniciamos la implementación de infraestructura de fibra
              óptica, una nueva etapa de crecimiento y expansión en comunidades urbanas y rurales.
            </p>
          </div>
        </div>
      </section>

      {/* INTERSHOCK Academy */}
      <section className="liquid-glass rounded-2xl p-8 border border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <SectionEyebrow label="INTERSHOCK Academy" tag="Capacitación" />
          <h3 className="text-2xl font-semibold text-white mt-2">
            Compartimos conocimiento.
          </h3>
          <p className="mt-2 text-xs text-white/60 max-w-lg leading-relaxed">
            Capacitación técnica para profesionales de redes y telecomunicaciones en el sureste mexicano.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {academyTopics.map((topic) => (
              <span
                key={topic}
                className="px-2.5 py-1 rounded-full border border-white/10 text-white/60 text-xs bg-white/[0.02]"
              >
                {topic}
              </span>
            ))}
          </div>
        </div>

        <div className="flex-shrink-0">
          <AppleButton
            label="Informes de cursos"
            onClick={onRequestQuote}
          />
        </div>
      </section>
    </div>
  );
};
