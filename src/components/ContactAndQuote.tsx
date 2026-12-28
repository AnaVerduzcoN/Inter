import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Mail,
  Phone,
  MapPin,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Send,
  Building,
  Sparkles,
} from 'lucide-react';
import { WhatsAppIcon, IntershockLogo } from './Icons';
import { AppleButton } from './AppleButton';

interface ContactAndQuoteProps {
  initialService?: string;
  initialLocation?: string;
}

export const ContactAndQuote: React.FC<ContactAndQuoteProps> = ({
  initialService = 'Internet Dedicado',
  initialLocation = '',
}) => {
  const [step, setStep] = useState<number>(1);
  const [perfil, setPerfil] = useState<'ISP' | 'Empresa' | 'Operador' | 'Integrador'>('ISP');
  const [servicio, setServicio] = useState<string>(initialService);
  const [capacidad, setCapacidad] = useState('1 Gbps');
  const [plazo, setPlazo] = useState('12 meses');
  const [origen, setOrigen] = useState(initialLocation || 'Cancún');
  const [destino, setDestino] = useState('');
  const [comentarios, setComentarios] = useState('');
  const [nombre, setNombre] = useState('');
  const [empresa, setEmpresa] = useState('');
  const [correo, setCorreo] = useState('');
  const [telefono, setTelefono] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const perfiles = ['ISP', 'Empresa', 'Operador', 'Integrador'] as const;
  const serviciosList = [
    'Internet Dedicado',
    'Transporte',
    'IP Transit',
    'Fibra Óptica',
    'Interconexión',
    'MPLS',
    'Televisión',
    'Otro',
  ];

  const capacidadesList = [
    '100 Mbps',
    '200 Mbps',
    '500 Mbps',
    '1 Gbps',
    '10 Gbps',
    '40 Gbps',
    '100 Gbps',
    'A consultar',
  ];

  const plazosList = ['12 meses', '24 meses', '36 meses', 'Proyecto especial'];

  const generateWhatsAppUrl = () => {
    const text = `Hola INTERSHOCK NETWORKS! Solicito cotización formal:
- Perfil: ${perfil}
- Servicio: ${servicio}
- Capacidad: ${capacidad}
- Plazo: ${plazo}
- Origen: ${origen || 'No especificado'}
${destino ? `- Destino: ${destino}` : ''}
${comentarios ? `- Requerimientos: ${comentarios}` : ''}
- Contacto: ${nombre || 'Interesado'} (${empresa || 'Empresa'})
- Teléfono: ${telefono}
- Correo: ${correo}`;
    return `https://wa.me/529984755579?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contacto" className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-20 md:py-28">
      <div className="grid md:grid-cols-12 gap-10 items-start">
        {/* Left Column: Direct Info */}
        <div className="md:col-span-5 space-y-6">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#00d2ff] uppercase tracking-wider">
            <Mail className="w-3.5 h-3.5" />
            <span>Contacto Directo</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-white leading-tight">
            ¿Necesitas conectividad?
          </h2>

          <p className="text-sm text-white/70 leading-relaxed">
            Cuéntanos qué necesitas y nuestro equipo de ingeniería analizará la
            mejor solución para tu infraestructura en Quintana Roo.
          </p>

          <div className="space-y-4 pt-2">
            <a
              href="https://wa.me/529984755579"
              target="_blank"
              rel="noreferrer"
              className="liquid-glass rounded-2xl p-4 border border-white/10 hover:border-[#25D366]/50 flex items-center gap-4 transition-all group cursor-pointer"
            >
              <div className="w-12 h-12 rounded-xl bg-[#25D366]/20 text-[#25D366] flex items-center justify-center flex-shrink-0">
                <WhatsAppIcon className="w-6 h-6" />
              </div>
              <div>
                <div className="text-[11px] text-white/50 uppercase font-medium">
                  Escríbenos por WhatsApp
                </div>
                <div className="text-sm font-semibold text-white group-hover:text-[#25D366] transition-colors">
                  +52 998 475 5579
                </div>
                <div className="text-[11px] text-white/40">Atención comercial inmediata</div>
              </div>
            </a>

            <div className="liquid-glass rounded-2xl p-4 border border-white/10 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/5 text-white/80 flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[11px] text-white/50 uppercase font-medium">
                  Correo Electrónico
                </div>
                <a
                  href="mailto:soporteinthershock@gmail.com"
                  className="text-sm font-semibold text-white hover:underline"
                >
                  soporteinthershock@gmail.com
                </a>
                <div className="text-[11px] text-white/40">Respuesta en horario laboral</div>
              </div>
            </div>

            <div className="liquid-glass rounded-2xl p-4 border border-white/10 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/5 text-white/80 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[11px] text-white/50 uppercase font-medium">
                  Sede Central & Cobertura
                </div>
                <div className="text-sm font-semibold text-white">
                  Quintana Roo, México
                </div>
                <div className="text-[11px] text-white/40">Península de Yucatán</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Multi-Step Cotizador Form */}
        <div className="md:col-span-7">
          <div className="liquid-glass rounded-3xl p-6 sm:p-8 border border-white/15 bg-[#0e1014]/95 shadow-2xl relative">
            {/* Steps indicator */}
            <div className="flex items-center justify-between pb-6 mb-6 border-b border-white/10">
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold font-mono transition-all ${
                      step === i
                        ? 'bg-white text-black'
                        : step > i
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                        : 'bg-white/5 text-white/40'
                    }`}
                  >
                    {step > i ? '✓' : i}
                  </div>
                ))}
              </div>
              <span className="text-xs text-white/50 font-mono">
                Paso {step} de 4
              </span>
            </div>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-10 text-center space-y-4"
              >
                <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-semibold text-white">
                  ¡Solicitud Registrada!
                </h3>
                <p className="text-xs text-white/60 max-w-sm mx-auto leading-relaxed">
                  Hemos recibido tus requerimientos de conectividad. Para acelerar la
                  revisión de factibilidad, puedes enviar la solicitud directamente a WhatsApp:
                </p>
                <div className="pt-2">
                  <a
                    href={generateWhatsAppUrl()}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#25D366] text-black font-semibold text-xs hover:bg-[#20ba59] transition-all shadow-lg"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-black" />
                    <span>Enviar a WhatsApp (+52 998 475 5579)</span>
                  </a>
                </div>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setStep(1);
                  }}
                  className="block mx-auto text-xs text-white/40 hover:text-white pt-3"
                >
                  Nueva cotización
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Step 1: Perfil */}
                {step === 1 && (
                  <motion.div
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="space-y-4"
                  >
                    <label className="block text-sm font-semibold text-white">
                      ¿Cuál es tu perfil?
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      {perfiles.map((p) => (
                        <button
                          key={p}
                          type="button"
                          onClick={() => setPerfil(p)}
                          className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                            perfil === p
                              ? 'border-[#00d2ff] bg-brand/20 text-white font-semibold'
                              : 'border-white/10 bg-white/[0.02] text-white/70 hover:border-white/20'
                          }`}
                        >
                          <div className="text-sm font-semibold">{p}</div>
                          <div className="text-[11px] text-white/50 mt-1">
                            {p === 'ISP'
                              ? 'Proveedor de Internet local/regional'
                              : p === 'Empresa'
                              ? 'Corporativo o negocio'
                              : p === 'Operador'
                              ? 'Telecom / Carrier nacional'
                              : 'Soluciones IT y redes'}
                          </div>
                        </button>
                      ))}
                    </div>

                    <div className="pt-4 flex justify-end">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="px-6 py-2.5 rounded-full bg-white text-black text-xs font-semibold hover:bg-white/90 flex items-center gap-1.5 cursor-pointer"
                      >
                        <span>Siguiente</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* Step 2: Servicio */}
                {step === 2 && (
                  <motion.div
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="space-y-4"
                  >
                    <label className="block text-sm font-semibold text-white">
                      ¿Qué servicio necesitas?
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {serviciosList.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setServicio(s)}
                          className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                            servicio === s
                              ? 'border-[#00d2ff] bg-brand/20 text-white font-semibold'
                              : 'border-white/10 bg-white/[0.02] text-white/70 hover:border-white/20'
                          }`}
                        >
                          <div className="text-xs font-medium">{s}</div>
                        </button>
                      ))}
                    </div>

                    <div className="pt-4 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="text-xs text-white/50 hover:text-white flex items-center gap-1"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span>Atrás</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setStep(3)}
                        className="px-6 py-2.5 rounded-full bg-white text-black text-xs font-semibold hover:bg-white/90 flex items-center gap-1.5 cursor-pointer"
                      >
                        <span>Siguiente</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* Step 3: Detalles */}
                {step === 3 && (
                  <motion.div
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="space-y-4"
                  >
                    <div className="text-sm font-semibold text-white">
                      Detalles del requerimiento
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[11px] text-white/60 block mb-1">
                          Capacidad
                        </label>
                        <select
                          value={capacidad}
                          onChange={(e) => setCapacidad(e.target.value)}
                          className="w-full bg-black/60 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                        >
                          {capacidadesList.map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="text-[11px] text-white/60 block mb-1">
                          Plazo estimado
                        </label>
                        <select
                          value={plazo}
                          onChange={(e) => setPlazo(e.target.value)}
                          className="w-full bg-black/60 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                        >
                          {plazosList.map((p) => (
                            <option key={p} value={p}>
                              {p}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[11px] text-white/60 block mb-1">
                          Ubicación de origen
                        </label>
                        <input
                          type="text"
                          value={origen}
                          onChange={(e) => setOrigen(e.target.value)}
                          placeholder="Ciudad o dirección (ej. Cancún)"
                          className="w-full bg-black/60 border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder:text-white/30 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="text-[11px] text-white/60 block mb-1">
                          Ubicación de destino (Opcional)
                        </label>
                        <input
                          type="text"
                          value={destino}
                          onChange={(e) => setDestino(e.target.value)}
                          placeholder="Para enlaces punto a punto"
                          className="w-full bg-black/60 border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder:text-white/30 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[11px] text-white/60 block mb-1">
                        Comentarios adicionales
                      </label>
                      <textarea
                        rows={2}
                        value={comentarios}
                        onChange={(e) => setComentarios(e.target.value)}
                        placeholder="Redundancia requerida, tipo de entrega (óptico/eléctrico), SLA..."
                        className="w-full bg-black/60 border border-white/10 rounded-xl p-2.5 text-xs text-white placeholder:text-white/30 focus:outline-none resize-none"
                      />
                    </div>

                    <div className="pt-3 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="text-xs text-white/50 hover:text-white flex items-center gap-1"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span>Atrás</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setStep(4)}
                        className="px-6 py-2.5 rounded-full bg-white text-black text-xs font-semibold hover:bg-white/90 flex items-center gap-1.5 cursor-pointer"
                      >
                        <span>Siguiente</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* Step 4: Contacto */}
                {step === 4 && (
                  <motion.div
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="space-y-4"
                  >
                    <div className="text-sm font-semibold text-white">
                      Tus datos de contacto
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[11px] text-white/60 block mb-1">
                          Nombre completo
                        </label>
                        <input
                          type="text"
                          required
                          value={nombre}
                          onChange={(e) => setNombre(e.target.value)}
                          placeholder="Tu nombre"
                          className="w-full bg-black/60 border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder:text-white/30 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="text-[11px] text-white/60 block mb-1">
                          Empresa o ISP
                        </label>
                        <input
                          type="text"
                          required
                          value={empresa}
                          onChange={(e) => setEmpresa(e.target.value)}
                          placeholder="Nombre comercial"
                          className="w-full bg-black/60 border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder:text-white/30 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[11px] text-white/60 block mb-1">
                          Correo electrónico
                        </label>
                        <input
                          type="email"
                          required
                          value={correo}
                          onChange={(e) => setCorreo(e.target.value)}
                          placeholder="contacto@empresa.com"
                          className="w-full bg-black/60 border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder:text-white/30 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="text-[11px] text-white/60 block mb-1">
                          Teléfono / WhatsApp
                        </label>
                        <input
                          type="tel"
                          required
                          value={telefono}
                          onChange={(e) => setTelefono(e.target.value)}
                          placeholder="+52 998 ..."
                          className="w-full bg-black/60 border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder:text-white/30 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="pt-4 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setStep(3)}
                        className="text-xs text-white/50 hover:text-white flex items-center gap-1"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span>Atrás</span>
                      </button>
                      <button
                        type="submit"
                        className="px-7 py-2.5 rounded-full bg-white text-black text-xs font-semibold hover:bg-white/90 flex items-center gap-1.5 cursor-pointer shadow-lg"
                      >
                        <span>Enviar Cotización</span>
                        <Send className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.div>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
