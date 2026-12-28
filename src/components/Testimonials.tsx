import React from 'react';
import { motion } from 'motion/react';

export const Testimonials: React.FC = () => {
  const testimonials = [
    {
      quote:
        'El enlace de transporte de 10 Gbps entre La Ideal y Tulum transformó nuestra capacidad troncal. Cero interrupciones durante la temporada alta.',
      name: 'Ing. Carlos Mendoza',
      role: 'Director de Operaciones',
      company: 'ISP RIVIERA',
    },
    {
      quote:
        'Interconectar nuestros PoPs mediante el backbone de INTERSHOCK nos permitió duplicar abonados sin tener que desplegar fibra civil desde cero.',
      name: 'Roberto Canché',
      role: 'Gerente de Infraestructura',
      company: 'CONECTA SUR',
    },
    {
      quote:
        'El soporte del NOC 24/7 y la latencia sub-3ms hacia los puntos de intercambio de tráfico hacen de INTERSHOCK un aliado de grado carrier.',
      name: 'Mariana Aguilar',
      role: 'Telecom Infrastructure Lead',
      company: 'CARIBE NETWORKS',
    },
  ];

  return (
    <section className="relative z-10 max-w-6xl mx-auto px-6 py-20 md:py-28 border-t border-white/10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((item, idx) => (
          <motion.figure
            key={item.name}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1, duration: 0.6 }}
            className="liquid-glass rounded-2xl p-6 border border-white/10 flex flex-col justify-between"
          >
            <blockquote className="text-sm text-white/80 leading-[1.6]">
              "{item.quote}"
            </blockquote>
            <figcaption className="mt-6 pt-5 border-t border-white/10">
              <div className="text-sm font-semibold text-white">{item.name}</div>
              <div className="text-xs text-white/50 mt-0.5">{item.role}</div>
              <div className="text-xs text-white font-semibold tracking-wide uppercase mt-2">
                {item.company}
              </div>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
};
