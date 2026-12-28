import React from 'react';
import { motion } from 'motion/react';
import {
  Globe2,
  Zap,
  ShieldCheck,
  Cable,
  Network,
  Tv,
  ArrowRight,
  Cpu,
  Lock,
  Layers,
  CheckCircle,
} from 'lucide-react';
import { SectionEyebrow } from './SectionEyebrow';
import { AppleButton } from './AppleButton';

interface TelecomServicesProps {
  onRequestQuote: (service?: string) => void;
}

export const TelecomServices: React.FC<TelecomServicesProps> = ({ onRequestQuote }) => {
  const carrierServices = [
    {
      title: 'IP Transit',
      desc: 'Conectividad hacia Internet para ISPs y operadores mediante infraestructura troncal de alta capacidad.',
      icon: Globe2,
      tags: ['IPv4 / IPv6', 'BGP', 'Capacidad Escalable', 'Redundancia', 'Monitoreo 24/7'],
      badge: 'Carrier Grade',
    },
    {
      title: 'Transporte de Datos',
      desc: 'Transporte de tráfico de capa 2/3 entre diferentes puntos de infraestructura y centros de datos.',
      icon: Zap,
      tags: ['1G', '10G', '40G', '100G', 'Baja Latencia'],
      badge: 'Hasta 100G',
    },
    {
      title: 'Internet Dedicado',
      desc: 'Conectividad empresarial simétrica con ancho de banda 100% garantizado y disponibilidad contractual.',
      icon: ShieldCheck,
      tags: ['IP Pública Fija', 'SLA 99.99%', 'Monitoreo Continuo', 'Soporte Especializado'],
      badge: 'Empresarial',
    },
    {
      title: 'Fibra Óptica',
      desc: 'Enlaces de fibra dedicados para cada necesidad de red, interconexión de sedes y distribución.',
      icon: Cable,
      tags: ['Punto a Punto', 'Última Milla', 'Transporte', 'Interconexión', 'Fibra Oscura'],
      badge: 'Infraestructura',
    },
    {
      title: 'MPLS Administrado',
      desc: 'Conectividad privada para empresas y operadores que requieren comunicación segura y priorizada entre múltiples sedes.',
      icon: Network,
      tags: ['QoS Priorizado', 'Malla Privada', 'Seguridad L2/L3', 'Gestión Integral'],
      badge: 'Red Privada',
    },
    {
      title: 'Televisión (NextTV)',
      desc: 'Canales de televisión digital para hogares y negocios con más de 30 canales HD en zonas seleccionadas de Quintana Roo.',
      icon: Tv,
      tags: ['+30 Canales', 'Plataforma NextTV', 'Calidad HD', 'Zonas Seleccionadas'],
      badge: 'Entretenimiento',
    },
  ];

  const ispSolutions = [
    'Transporte de alta capacidad',
    'Internet troncal (IP Transit)',
    'Última milla y distribución',
    'Interconexión en IXP & Peering',
    'Soporte técnico NOC especializado 24/7',
  ];

  const securityFeatures = [
    {
      title: 'Protección de prefijos',
      desc: 'Filtrado y validación de anuncios mediante RPKI e IRR para evitar secuestros de tráfico.',
    },
    {
      title: 'Control de rutas BGP',
      desc: 'Políticas de enrutamiento controladas con conmutación dinámica ante fallas de ruta.',
    },
    {
      title: 'Monitoreo de tráfico',
      desc: 'Visibilidad continua y telemetría en tiempo real sobre flujos de datos en el backbone.',
    },
    {
      title: 'Detección de anomalías',
      desc: 'Identificación temprana de comportamientos atípicos y picos inusuales de tráfico.',
    },
    {
      title: 'Mitigación de ataques DDoS',
      desc: 'Capacidad de respuesta y absorción para salvaguardar la infraestructura y usuarios.',
    },
    {
      title: 'Protección de infraestructura',
      desc: 'Seguridad física y perimetral en equipos, routers de core y enlaces críticos.',
    },
  ];

  return (
    <section id="servicios" className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-20 md:py-28 border-t border-white/10">
      {/* Eyebrow and Headline */}
      <div className="flex flex-col items-start mb-12">
        <SectionEyebrow label="Servicios Telecom" tag="Grado Carrier" />
        <h2 className="mt-4 text-3xl md:text-5xl font-semibold tracking-tight text-white leading-tight">
          Conectividad de grado carrier.
        </h2>
        <p className="mt-4 text-white/60 text-base max-w-2xl leading-relaxed">
          Diseñamos y operamos soluciones de telecomunicaciones robustas con los
          más altos estándares de disponibilidad, latencia y escalabilidad para operadores, ISPs y empresas.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
        {carrierServices.map((svc, idx) => {
          const Icon = svc.icon;
          return (
            <motion.div
              key={svc.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08, duration: 0.5 }}
              className="liquid-glass rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#00d2ff]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-white/60">
                    {svc.badge}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-white tracking-tight">
                  {svc.title}
                </h3>
                <p className="mt-2 text-xs text-white/60 leading-relaxed min-h-[40px]">
                  {svc.desc}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {svc.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded text-[11px] bg-white/[0.04] text-white/80 border border-white/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                <button
                  onClick={() => onRequestQuote(svc.title)}
                  className="text-xs text-white hover:text-[#00d2ff] transition-colors flex items-center gap-1 font-semibold cursor-pointer"
                >
                  <span>Solicitar cotización</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Banner: Soluciones para ISPs */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="liquid-glass rounded-3xl p-8 border border-white/10 bg-gradient-to-br from-white/[0.03] to-brand/10 mb-20"
      >
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <span className="text-xs font-semibold text-[#00d2ff] uppercase tracking-wider">
              Soluciones para ISPs
            </span>
            <h3 className="mt-2 text-2xl md:text-4xl font-semibold text-white tracking-tight leading-snug">
              Tu crecimiento comienza con nuestra infraestructura.
            </h3>
            <p className="mt-4 text-white/70 text-sm leading-relaxed">
              INTERSHOCK NETWORKS puede ayudar a los proveedores de Internet a ampliar su
              cobertura sin construir toda la infraestructura desde cero. Conéctate a nuestro
              backbone y amplía tu alcance de forma inmediata.
            </p>
            <div className="mt-6">
              <AppleButton
                label="Hablar con un especialista"
                onClick={() => onRequestQuote('Solución para ISPs')}
              />
            </div>
          </div>

          <div className="liquid-glass rounded-2xl p-6 border border-white/10 space-y-3">
            <div className="text-xs font-semibold text-white/50 uppercase tracking-wider">
              Capacidades clave para proveedores
            </div>
            {ispSolutions.map((item) => (
              <div key={item} className="flex items-center gap-2.5 text-xs text-white/80">
                <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Interconexión & Peering + Seguridad y Mitigación */}
      <div id="interconexion" className="grid md:grid-cols-2 gap-10 items-start">
        {/* Left: Interconexión & Peering */}
        <div>
          <SectionEyebrow label="Interconexión & Peering" tag="Ecosistema Global" />
          <h3 className="mt-3 text-2xl md:text-3xl font-semibold text-white tracking-tight">
            Conectamos tu red con el ecosistema de Internet.
          </h3>
          <p className="mt-3 text-white/60 text-xs sm:text-sm leading-relaxed">
            Intercambio de tráfico dinámico y directo para optimizar rutas, reducir
            latencia hacia los principales proveedores de contenido mundial y elevar la calidad de experiencia.
          </p>

          <div className="mt-6 space-y-3">
            <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10">
              <div className="font-semibold text-white text-xs">BGP (Border Gateway Protocol)</div>
              <div className="text-[11px] text-white/60 mt-0.5">Enrutamiento dinámico entre sistemas autónomos redundante.</div>
            </div>
            <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10">
              <div className="font-semibold text-white text-xs">IPv4 / IPv6 Dual Stack</div>
              <div className="text-[11px] text-white/60 mt-0.5">Doble pila de protocolos nativa en toda la infraestructura.</div>
            </div>
            <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10">
              <div className="font-semibold text-white text-xs">Peering Directo & IXP</div>
              <div className="text-[11px] text-white/60 mt-0.5">Intercambio directo de tráfico en puntos neutros de interconexión.</div>
            </div>
            <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10">
              <div className="font-semibold text-white text-xs">Integración con CDN</div>
              <div className="text-[11px] text-white/60 mt-0.5">Caché distribuida para plataformas de video, streaming y gaming.</div>
            </div>
          </div>
        </div>

        {/* Right: Seguridad & Mitigación */}
        <div>
          <SectionEyebrow label="Seguridad & Mitigación" tag="Protección Activa" />
          <h3 className="mt-3 text-2xl md:text-3xl font-semibold text-white tracking-tight">
            Protegemos nuestra infraestructura.
          </h3>
          <p className="mt-3 text-white/60 text-xs sm:text-sm leading-relaxed">
            Medidas avanzadas en capa de red para salvaguardar la estabilidad, integridad
            y disponibilidad de los enlaces y clientes interconectados.
          </p>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {securityFeatures.map((sec) => (
              <div
                key={sec.title}
                className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 hover:border-white/20 transition-all"
              >
                <div className="font-semibold text-white text-xs flex items-center gap-1.5">
                  <Lock className="w-3 h-3 text-[#00d2ff]" />
                  <span>{sec.title}</span>
                </div>
                <div className="text-[11px] text-white/50 mt-1 leading-relaxed">
                  {sec.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
