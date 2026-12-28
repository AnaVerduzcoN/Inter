import React from 'react';
import { motion } from 'motion/react';

export const LogoCloud: React.FC = () => {
  const logos = [
    'BGP Core',
    'MikroTik',
    'GPON / XGS',
    'MPLS Mesh',
    'Cisco IOS',
    'IPv4 / IPv6',
    'OSPF Area',
    'RPKI Valid',
  ];

  return (
    <section className="relative z-10 max-w-6xl mx-auto px-6 py-16 md:py-20">
      <div className="text-center">
        <p className="text-xs uppercase tracking-widest text-white/40 font-medium">
          Tecnología troncal y protocolos en operación 24/7
        </p>

        <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-6 items-center">
          {logos.map((name, index) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
              className="flex items-center justify-center py-2"
            >
              <span className="text-sm font-semibold tracking-tight text-white/50 hover:text-white transition-colors cursor-default select-none">
                {name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
