import React, { useState } from 'react';

interface PricingSectionProps {
  onSelectPlan?: (planName: string) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onSelectPlan }) => {
  const [yearly, setYearly] = useState(false);

  const plans = [
    {
      tier: 'Promo 10° Aniversario',
      speed: '100 Mbps',
      price: yearly ? '$3.500/y' : '$350/m',
      desc: 'Promoción exclusiva del mes: 100 Mbps, NextTV con +30 canales, Netflix incluido primer mes e instalación de solo $100.',
      features: [
        '100 Mbps de velocidad simétrica',
        'NextTV con +30 canales de televisión',
        'Netflix incluido por 1 mes',
        'Instalación promocional por $100 pesos',
        'Válida solo este mes en Quintana Roo',
      ],
      isPro: false,
    },
    {
      tier: 'Paquete Básico',
      speed: '100 Mbps',
      price: yearly ? '$4.000/y' : '$400/m',
      desc: 'Para navegación fluida, home office y reproducción multimedia continua en alta definición.',
      features: [
        '100 Mbps de velocidad estable',
        'NextTV con 30 canales de televisión',
        'Instalación en promoción de $950 a $550',
        'WiFi de alta cobertura en el hogar',
        'Soporte técnico continuo',
      ],
      isPro: false,
    },
    {
      tier: 'Paquete Gaming & Pro',
      speed: '300 Mbps',
      price: yearly ? '$7.500/y' : '$750/m',
      desc: 'Servicio dedicado, ruteo optimizado de baja latencia y soporte técnico especializado.',
      features: [
        '300 Mbps de velocidad máxima',
        'NextTV con 30 canales de televisión',
        'Servicio dedicado prioritario',
        'Soporte técnico especializado directo',
        'Instalación en promoción de $950 a $550',
      ],
      isPro: true,
    },
  ];

  return (
    <section id="paquetes" className="c3-pricing-section">
      {/* Pricing-specific noise filter with overlay blend */}
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
        <filter id="c3-noise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.5"
            numOctaves="2"
            stitchTiles="stitch"
          />
          <feComponentTransfer>
            <feFuncA type="linear" slope="0.075" />
          </feComponentTransfer>
          <feComposite in2="SourceGraphic" operator="in" result="noise" />
          <feBlend in="SourceGraphic" in2="noise" mode="overlay" />
        </filter>
      </svg>

      {/* Watermark with exact noise filter and gradient from design 1 */}
      <div className="c3-watermark-container">
        <div className="c3-watermark-main">
          <span className="c3-watermark-line-1">Tu conexión.</span>
          <span className="c3-watermark-line-2">Revitalizada</span>
        </div>
      </div>

      {/* Grid of 3 Cards with exact design 1 classes */}
      <div className="c3-grid">
        {plans.map((plan) => (
          <div
            key={plan.tier}
            className={`c3-card ${plan.isPro ? 'c3-card-pro' : ''}`}
          >
            <span className="c3-tier-small">{plan.tier}</span>
            <div className="c3-tier-large">{plan.price}</div>
            <p className="c3-desc">{plan.desc}</p>

            <ul className="c3-list">
              {plan.features.map((feature, idx) => (
                <li key={idx}>
                  <span className="c3-check">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-white"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={() => onSelectPlan?.(plan.tier)}
              className="c3-btn"
            >
              Me Interesa
            </button>
          </div>
        ))}
      </div>

      {/* Yearly toggle below with exact styling */}
      <div className="c3-toggle-wrap">
        <span className="text-sm font-medium text-white/80 select-none">
          Pago Anual
        </span>
        <button
          type="button"
          className={`c3-toggle ${yearly ? 'active' : ''}`}
          onClick={() => setYearly(!yearly)}
          aria-label="Alternar facturación anual"
        >
          <span className="c3-toggle-knob" />
        </button>
      </div>

      <div className="mt-8 text-center text-xs text-white/40 max-w-md">
        Precios en MXN. Disponibilidad sujeta a cobertura en tu domicilio en Quintana Roo.
        Precios y promociones sujetos a cambio sin previo aviso.
      </div>
    </section>
  );
};
