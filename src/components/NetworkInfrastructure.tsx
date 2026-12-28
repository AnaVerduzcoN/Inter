import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  MapPin,
  Radio,
  Search,
  ArrowRight,
  Layers,
  Activity,
} from 'lucide-react';
import { SectionEyebrow } from './SectionEyebrow';

interface LocalidadItem {
  nombre: string;
  tipo: 'PoP' | 'NAP' | 'Próximamente';
  municipio: string;
  estado: string;
  servicios: string[];
}

const localidadesData: LocalidadItem[] = [
  {
    nombre: 'Cancún',
    tipo: 'PoP',
    municipio: 'Benito Juárez',
    estado: 'Quintana Roo',
    servicios: ['IP Transit', 'Internet Dedicado', 'Transporte'],
  },
  {
    nombre: 'Playa del Carmen',
    tipo: 'PoP',
    municipio: 'Solidaridad',
    estado: 'Quintana Roo',
    servicios: ['Internet Dedicado', 'Transporte', 'MPLS'],
  },
  {
    nombre: 'Tulum',
    tipo: 'PoP',
    municipio: 'Tulum',
    estado: 'Quintana Roo',
    servicios: ['Transporte', 'Internet Dedicado'],
  },
  {
    nombre: 'Chetumal',
    tipo: 'PoP',
    municipio: 'Othón P. Blanco',
    estado: 'Quintana Roo',
    servicios: ['IP Transit', 'Internet Dedicado'],
  },
  {
    nombre: 'Cozumel',
    tipo: 'PoP',
    municipio: 'Cozumel',
    estado: 'Quintana Roo',
    servicios: ['Internet Dedicado', 'Transporte Submarino'],
  },
  {
    nombre: 'Puerto Morelos',
    tipo: 'PoP',
    municipio: 'Puerto Morelos',
    estado: 'Quintana Roo',
    servicios: ['Internet Dedicado'],
  },
  {
    nombre: 'Bacalar',
    tipo: 'NAP',
    municipio: 'Bacalar',
    estado: 'Quintana Roo',
    servicios: ['Transporte', 'Última Milla'],
  },
  {
    nombre: 'Felipe Carrillo Puerto',
    tipo: 'NAP',
    municipio: 'Felipe Carrillo Puerto',
    estado: 'Quintana Roo',
    servicios: ['Transporte', 'Conectividad Rural'],
  },
  {
    nombre: 'La Ideal',
    tipo: 'NAP',
    municipio: 'Lázaro Cárdenas',
    estado: 'Quintana Roo',
    servicios: ['Transporte 10 Gbps'],
  },
  {
    nombre: 'El Tintal',
    tipo: 'PoP',
    municipio: 'Lázaro Cárdenas',
    estado: 'Quintana Roo',
    servicios: ['Internet Dedicado'],
  },
  {
    nombre: 'Francisco May',
    tipo: 'PoP',
    municipio: 'Tulum',
    estado: 'Quintana Roo',
    servicios: ['Internet Dedicado'],
  },
  {
    nombre: 'Manuel Antonio',
    tipo: 'PoP',
    municipio: 'Tulum',
    estado: 'Quintana Roo',
    servicios: ['Internet Dedicado'],
  },
  {
    nombre: 'San Juan de Dios',
    tipo: 'PoP',
    municipio: 'Tulum',
    estado: 'Quintana Roo',
    servicios: ['Internet Dedicado'],
  },
  {
    nombre: 'Tres Reyes',
    tipo: 'PoP',
    municipio: 'Lázaro Cárdenas',
    estado: 'Quintana Roo',
    servicios: ['Internet Dedicado'],
  },
  {
    nombre: 'Nuevo Xcán',
    tipo: 'PoP',
    municipio: 'Lázaro Cárdenas',
    estado: 'Quintana Roo',
    servicios: ['Internet Dedicado'],
  },
  {
    nombre: 'Yalcobá',
    tipo: 'PoP',
    municipio: 'Valladolid',
    estado: 'Yucatán',
    servicios: ['Internet Dedicado'],
  },
  {
    nombre: 'Cuncunul',
    tipo: 'Próximamente',
    municipio: 'Cuncunul',
    estado: 'Yucatán',
    servicios: ['Internet Dedicado'],
  },
];

interface NetworkInfrastructureProps {
  onFactibilidad: (lugar: string) => void;
}

export const NetworkInfrastructure: React.FC<NetworkInfrastructureProps> = ({
  onFactibilidad,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<'Todos' | 'PoP' | 'NAP' | 'Próximamente'>('Todos');

  const filteredLocalidades = localidadesData.filter((item) => {
    const matchesSearch =
      item.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.municipio.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.servicios.some((s) => s.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesFilter =
      selectedFilter === 'Todos' || item.tipo === selectedFilter;

    return matchesSearch && matchesFilter;
  });

  const pilares = [
    {
      titulo: 'PoPs',
      desc: 'Puntos de presencia estratégicos.',
      tag: 'Presencia',
      icon: MapPin,
    },
    {
      titulo: 'NAPs',
      desc: 'Infraestructura de distribución y concentración.',
      tag: 'Distribución',
      icon: Radio,
    },
    {
      titulo: 'Fibra óptica',
      desc: 'Red para transportar grandes volúmenes de información.',
      tag: 'Transporte',
      icon: Activity,
    },
    {
      titulo: 'Backbone',
      desc: 'Infraestructura de alta capacidad para conectar diferentes puntos de la red.',
      tag: 'Troncal',
      icon: Layers,
    },
  ];

  return (
    <section id="red" className="relative z-10 max-w-6xl mx-auto px-6 py-20 md:py-28">
      {/* Header */}
      <div className="flex flex-col items-start mb-12">
        <SectionEyebrow label="Nuestra Red" tag="Infraestructura" />
        <h2 className="mt-5 text-3xl md:text-5xl font-semibold tracking-tight leading-[1.02] text-white">
          Una infraestructura diseñada <br />
          para conectar Quintana Roo.
        </h2>
        <p className="mt-6 text-white/60 text-base leading-[1.6] max-w-md">
          INTERSHOCK NETWORKS opera una infraestructura de telecomunicaciones orientada
          a ofrecer conectividad confiable y de alta capacidad para ISPs, empresas y operadores.
        </p>
      </div>

      {/* 4 Pilares de Red in liquid-glass */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
        {pilares.map((p, idx) => {
          const Icon = p.icon;
          return (
            <motion.div
              key={p.titulo}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08, duration: 0.5 }}
              className="liquid-glass rounded-2xl p-5 border border-white/10 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full border border-white/10 text-white/50">
                    {p.tag}
                  </span>
                </div>
                <h3 className="text-sm font-semibold text-white tracking-tight">
                  {p.titulo}
                </h3>
                <p className="mt-2 text-xs text-white/60 leading-relaxed">
                  {p.desc}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Cobertura Interactiva Section */}
      <div className="liquid-glass rounded-2xl p-6 sm:p-8 border border-white/10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div>
            <SectionEyebrow label="Cobertura Interactiva" tag="16 Localidades" />
            <h3 className="text-xl sm:text-2xl font-semibold text-white mt-2">
              ¿Hay servicio en tu localidad? Búscala aquí
            </h3>
            <p className="text-xs text-white/50 mt-1">
              Explora la red en Quintana Roo. Selecciona un punto para consultar capacidad y factibilidad técnica.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-white/[0.04] rounded-xl border border-white/10 self-start md:self-auto">
            {(['Todos', 'PoP', 'NAP', 'Próximamente'] as const).map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  selectedFilter === filter
                    ? 'bg-white text-black font-semibold'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Search input */}
        <div className="mt-6 relative">
          <Search className="w-4 h-4 text-white/40 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Escribe tu localidad o municipio…"
            className="w-full bg-black/50 border border-white/10 rounded-xl pl-11 pr-4 py-2.5 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-white/30"
          />
        </div>

        {/* Localidades Grid */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[420px] overflow-y-auto pr-1">
          {filteredLocalidades.map((loc) => {
            const isSoon = loc.tipo === 'Próximamente';
            return (
              <div
                key={loc.nombre}
                className="liquid-glass rounded-xl p-4 border border-white/10 hover:border-white/20 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-white text-xs">
                      {loc.nombre}
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full border border-white/10 text-white/60 bg-white/[0.02]">
                      {loc.tipo}
                    </span>
                  </div>

                  <div className="text-[11px] text-white/50 mb-3">
                    {loc.municipio}, {loc.estado}
                  </div>

                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {loc.servicios.map((svc) => (
                      <span
                        key={svc}
                        className="px-2 py-0.5 rounded text-[10px] bg-white/5 text-white/70"
                      >
                        {svc}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                  <button
                    onClick={() => onFactibilidad(loc.nombre)}
                    className="text-xs text-white/80 hover:text-white flex items-center gap-1 font-medium cursor-pointer"
                  >
                    <span>Factibilidad</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>

                  <button
                    onClick={() => onFactibilidad(loc.nombre)}
                    className="text-[11px] px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                  >
                    Ver paquetes
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
